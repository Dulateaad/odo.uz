'use client';

import { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { RecaptchaVerifier, signInWithPhoneNumber, ConfirmationResult } from 'firebase/auth';
import { useAuth, useFirestore } from '@/firebase';
import { doc, serverTimestamp } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';

// Updated regex to support Uzbekistan (+998) and Kazakhstan (+7) numbers
const phoneSchema = z.object({
  phone: z.string().regex(
    /^(\+998 \d{2} \d{3} \d{2} \d{2}|\+7 \d{3} \d{3} \d{2} \d{2})$/,
    'Неверный формат номера. Пример: +998 90 123 45 67 или +7 777 123 45 67'
  ),
});

const codeSchema = z.object({
  code: z.string().length(6, 'Код должен состоять из 6 цифр'),
});

type UserRole = 'client' | 'specialist';

interface PhoneSignInProps {
  role: UserRole;
}

export function PhoneSignIn({ role }: PhoneSignInProps) {
  const { toast } = useToast();
  const router = useRouter();
  const auth = useAuth();
  const firestore = useFirestore();

  const [step, setStep] = useState<'phone' | 'code'>('phone');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [resendTimer, setResendTimer] = useState(60);

  const recaptchaVerifier = useRef<RecaptchaVerifier | null>(null);
  const recaptchaContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (auth && recaptchaContainerRef.current && !recaptchaVerifier.current) {
        recaptchaVerifier.current = new RecaptchaVerifier(auth, recaptchaContainerRef.current, {
        size: 'invisible',
        callback: (response: any) => {
          // reCAPTCHA solved, allow signInWithPhoneNumber.
        },
      });
    }
  }, [auth]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (step === 'code' && resendTimer > 0) {
      timer = setInterval(() => {
        setResendTimer(prev => prev - 1);
      }, 1000);
    } else if (resendTimer === 0) {
        setStep('phone');
        setResendTimer(60);
    }
    return () => clearInterval(timer);
  }, [step, resendTimer]);


  const phoneForm = useForm<z.infer<typeof phoneSchema>>({
    resolver: zodResolver(phoneSchema),
    defaultValues: { phone: '+998 ' },
  });

  const codeForm = useForm<z.infer<typeof codeSchema>>({
    resolver: zodResolver(codeSchema),
    defaultValues: { code: '' },
  });

  const handlePhoneSubmit = async (values: z.infer<typeof phoneSchema>) => {
    setIsSubmitting(true);
    if (!recaptchaVerifier.current || !auth) {
        toast({ variant: 'destructive', title: 'Ошибка', description: 'reCAPTCHA не инициализирован.' });
        setIsSubmitting(false);
        return;
    }
    
    const formattedPhoneNumber = values.phone.replace(/\s/g, '');
    setPhoneNumber(formattedPhoneNumber);

    try {
      const result = await signInWithPhoneNumber(auth, formattedPhoneNumber, recaptchaVerifier.current);
      setConfirmationResult(result);
      setStep('code');
      setResendTimer(60);
      toast({ title: 'Код отправлен', description: 'Мы отправили SMS с кодом подтверждения на ваш номер.' });
    } catch (error: any) {
      console.error('Ошибка отправки SMS:', error);
      toast({
        variant: 'destructive',
        title: 'Не удалось отправить код',
        description: error.message,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCodeSubmit = async (values: z.infer<typeof codeSchema>) => {
    setIsSubmitting(true);
    if (!confirmationResult || !firestore) {
      toast({ variant: 'destructive', title: 'Ошибка', description: 'Сначала необходимо запросить код.' });
      setIsSubmitting(false);
      return;
    }
    try {
      const userCredential = await confirmationResult.confirm(values.code);
      const user = userCredential.user;

      if (user) {
        const userRef = doc(firestore, 'users', user.uid);
        setDocumentNonBlocking(userRef, {
            uid: user.uid,
            phoneNumber: user.phoneNumber,
            role: role, // Set role from props
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
            isBlocked: false,
        }, { merge: true });
        
        toast({ title: 'Вход выполнен успешно!', description: 'Добро пожаловать!' });
        router.push('/');
      }
    } catch (error: any) {
      console.error('Ошибка подтверждения кода:', error);
      toast({
        variant: 'destructive',
        title: 'Неверный код',
        description: 'Введенный код неверный. Попробуйте еще раз.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
        <div ref={recaptchaContainerRef}></div>
      {step === 'phone' && (
        <Form {...phoneForm}>
          <form onSubmit={phoneForm.handleSubmit(handlePhoneSubmit)} className="space-y-6">
            <FormField
              control={phoneForm.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Номер телефона</FormLabel>
                  <FormControl>
                    <Input placeholder="+998 90 123 45 67" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Получить код
            </Button>
          </form>
        </Form>
      )}

      {step === 'code' && (
        <Form {...codeForm}>
          <form onSubmit={codeForm.handleSubmit(handleCodeSubmit)} className="space-y-6">
            <p className="text-center text-sm text-muted-foreground">
                Мы отправили код на номер {phoneNumber}. <Button variant="link" size="sm" className="p-0 h-auto" onClick={() => {setStep('phone'); setResendTimer(60);}}>Изменить номер</Button>
            </p>
            <FormField
              control={codeForm.control}
              name="code"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Код из SMS</FormLabel>
                  <FormControl>
                    <Input placeholder="123456" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Войти
            </Button>
            <div className="text-center text-sm">
              <Button 
                variant="link" 
                size="sm" 
                onClick={() => handlePhoneSubmit({phone: phoneNumber})}
                disabled={resendTimer > 0 || isSubmitting}
              >
                Отправить код повторно {resendTimer > 0 ? `через ${resendTimer} с.` : ''}
              </Button>
            </div>
          </form>
        </Form>
      )}
    </div>
  );
}
