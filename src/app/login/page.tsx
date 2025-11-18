'use client';

import { PhoneSignIn } from '@/components/auth/phone-signin';
import { Logo } from '@/components/logo';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useLanguage } from '@/context/language-context';
import { translations } from '@/locales/translations';
import Link from 'next/link';

export default function LoginPage() {
  const { language } = useLanguage();
  const t = translations[language]; // Using Russian for now as it's the default

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-muted">
        <div className="absolute top-8 left-8">
            <Link href="/">
                <Logo />
            </Link>
        </div>
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-2xl">Вход или регистрация</CardTitle>
          <CardDescription>Введите свой номер телефона, чтобы продолжить</CardDescription>
        </CardHeader>
        <CardContent>
          <PhoneSignIn />
        </CardContent>
      </Card>
    </div>
  );
}
