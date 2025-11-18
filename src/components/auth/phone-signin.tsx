'use client';

import { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { RecaptchaVerifier, signInWithPhoneNumber, ConfirmationResult } from 'firebase/auth';
import { useAuth, useFirestore } from '@/firebase';
import { doc, serverTimestamp } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import Image from 'next/image';

const uzbekistanPhoneRegex = /^\d{2} \d{3} \d{2} \d{2}$/; // 90 123 45 67
const kazakhstanPhoneRegex = /^\d{3} \d{3} \d{2} \d{2}$/; // 777 123 45 67

const phoneSchema = z.object({
  countryCode: z.string(),
  phone: z.string().min(1, "Пожалуйста, введите номер телефона."),
}).refine(data => {
  const phone = data.phone.replace(/\s/g, '');
  if (data.countryCode === '+998') {
    return /^\d{9}$/.test(phone);
  }
  if (data.countryCode === '+7') {
    return /^\d{10}$/.test(phone);
  }
  return false;
}, {
  message: "Неверный формат номера телефона.",
  path: ["phone"],
});

const codeSchema = z.object({
  code: z.string().length(6, 'Код должен состоять из 6 цифр'),
});

type UserRole = 'client' | 'specialist';

interface PhoneSignInProps {
  role: UserRole;
}

const formatPhoneNumber = (value: string, countryCode: string) => {
    const numbers = value.replace(/\D/g, '');
    if (countryCode === '+998') {
        return numbers.slice(0, 9).replace(/(\d{2})(\d{3})(\d{2})(\d{2})/, '$1 $2 $3 $4').trim();
    }
    if (countryCode === '+7') {
        return numbers.slice(0, 10).replace(/(\d{3})(\d{3})(\d{2})(\d{2})/, '$1 $2 $3 $4').trim();
    }
    return value;
};


export function PhoneSignIn({ role }: PhoneSignInProps) {
  const { toast } = useToast();
  const router = useRouter();
  const auth = useAuth();
  const firestore = useFirestore();

  const [step, setStep] = useState<'phone' | 'code'>('phone');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
  const [fullPhoneNumber, setFullPhoneNumber] = useState('');
  const [resendTimer, setResendTimer] = useState(60);

  const recaptchaVerifier = useRef<RecaptchaVerifier | null>(null);
  const recaptchaContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (auth && recaptchaContainerRef.current && !recaptchaVerifier.current) {
        recaptchaVerifier.current = new RecaptchaVerifier(auth, recaptchaContainerRef.current, {
        size: 'invisible',
        callback: (response: any) => {},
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
        // Optionally reset to phone step or just enable resend
    }
    return () => clearInterval(timer);
  }, [step, resendTimer]);


  const phoneForm = useForm<z.infer<typeof phoneSchema>>({
    resolver: zodResolver(phoneSchema),
    defaultValues: { countryCode: '+998', phone: '' },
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
    
    const formattedPhoneNumber = `${values.countryCode}${values.phone.replace(/\s/g, '')}`;
    setFullPhoneNumber(formattedPhoneNumber);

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
        description: 'Убедитесь, что номер введен верно, или попробуйте позже.',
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
  
  const selectedCountryCode = phoneForm.watch('countryCode');

  return (
    <div>
        <div ref={recaptchaContainerRef}></div>
      {step === 'phone' && (
        <Form {...phoneForm}>
          <form onSubmit={phoneForm.handleSubmit(handlePhoneSubmit)} className="space-y-6">
            <div className="space-y-2">
              <FormLabel>Номер телефона</FormLabel>
              <div className="flex gap-2">
                <FormField
                    control={phoneForm.control}
                    name="countryCode"
                    render={({ field }) => (
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                                <SelectTrigger className="w-[120px]">
                                    <SelectValue placeholder="Код страны" />
                                </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="+998">
                                    <div className="flex items-center gap-2">
                                        <Image src="https://flagcdn.com/uz.svg" width={20} height={15} alt="UZ Flag" />
                                        +998
                                    </div>
                                </SelectItem>
                                <SelectItem value="+7">
                                     <div className="flex items-center gap-2">
                                        <Image src="https://flagcdn.com/kz.svg" width={20} height={15} alt="KZ Flag" />
                                        +7
                                    </div>
                                </SelectItem>
                            </SelectContent>
                        </Select>
                    )}
                />
                <FormField
                  control={phoneForm.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormControl>
                        <Input 
                            placeholder={selectedCountryCode === '+998' ? '90 123 45 67' : '777 123 45 67'}
                            {...field}
                            onChange={e => field.onChange(formatPhoneNumber(e.target.value, selectedCountryCode))}
                         />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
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
                Мы отправили код на номер {fullPhoneNumber}. <Button variant="link" size="sm" className="p-0 h-auto" onClick={() => {setStep('phone'); }}>Изменить номер</Button>
            </p>
            <FormField
              control={codeForm.control}
              name="code"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Код из SMS</FormLabel>
                  <FormControl>
                    <Input placeholder="123456" {...field} className="text-center tracking-[0.5em] text-lg" />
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
                onClick={() => handlePhoneSubmit(phoneForm.getValues())}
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
