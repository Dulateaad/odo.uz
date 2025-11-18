'use client';

import { useState } from 'react';
import { PhoneSignIn } from '@/components/auth/phone-signin';
import { Logo } from '@/components/logo';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Link from 'next/link';

export type UserRole = 'client' | 'specialist';

export default function LoginPage() {
  const [role, setRole] = useState<UserRole>('client');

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
          <CardDescription>Выберите свою роль и введите номер телефона</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={role} onValueChange={(value) => setRole(value as UserRole)} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="client">Я клиент</TabsTrigger>
              <TabsTrigger value="specialist">Я специалист</TabsTrigger>
            </TabsList>
            <TabsContent value="client" className="pt-6">
              <PhoneSignIn role="client" />
            </TabsContent>
            <TabsContent value="specialist" className="pt-6">
              <PhoneSignIn role="specialist" />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
