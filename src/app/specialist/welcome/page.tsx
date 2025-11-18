'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, ExternalLink, LockKeyhole } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function SpecialistWelcomePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-muted/20 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
            <h1 className="font-headline text-3xl font-extrabold tracking-tight">
                Станьте специалистом ODO.UZ
            </h1>
            <p className="mt-2 text-muted-foreground">
                Получайте заказы, управляйте своим графиком и зарабатывайте больше.
            </p>
        </div>

        <Card className="w-full">
            <CardHeader>
                <div className="w-full aspect-video relative rounded-t-lg overflow-hidden mb-4">
                    <Image 
                        src="https://picsum.photos/seed/handyman/600/400" 
                        alt="Работающий мастер" 
                        layout="fill"
                        objectFit="cover"
                        data-ai-hint="professional handyman"
                    />
                </div>
                <CardTitle>Преимущества для вас</CardTitle>
            </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold">Постоянный поток заказов</h3>
                <p className="text-sm text-muted-foreground">Мы приводим клиентов прямо к вам.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold">Гибкий график</h3>
                <p className="text-sm text-muted-foreground">Работайте только тогда, когда вам удобно.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold">Гарантия оплаты и безопасности</h3>
                <p className="text-sm text-muted-foreground">Все заказы и платежи проходят через платформу.</p>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex-col gap-4">
            <Button className="w-full" size="lg" asChild>
                {/* TODO: Implement OneID flow */}
              <Link href="/specialist/onboarding">
                <LockKeyhole className="mr-2" />
                Войти через OneID
              </Link>
            </Button>
            <p className="text-sm text-muted-foreground">
              Уже зарегистрированы?{' '}
              <Link href="/login?role=specialist" className="font-semibold text-primary hover:underline">
                Войти в аккаунт
              </Link>
            </p>
          </CardFooter>
        </Card>
        
        <div className="mt-8 text-center text-xs text-muted-foreground">
            <Link href="/faq" className="hover:underline">Как это работает?</Link>
            <span className="mx-2">·</span>
            <Link href="/tariffs" className="hover:underline">Тарифы</Link>
            <span className="mx-2">·</span>
            <Link href="/terms" className="hover:underline">Пользовательское соглашение</Link>
        </div>
      </div>
    </div>
  );
}
