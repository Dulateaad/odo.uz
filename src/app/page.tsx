'use client';
import { Baby, HardHat, Search, Scissors, Wrench } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/context/language-context';
import { translations } from '@/locales/translations';
import { Header } from '@/components/landing/header';
import { Input } from '@/components/ui/input';
import Link from 'next/link';

function CategoriesSection() {
  const { language } = useLanguage();
  const t = translations[language].services;

  const categories = [
    { icon: Scissors, title: t.barbers.title, description: t.barbers.description, href: "/specialists/barbers" },
    { icon: Baby, title: t.nannies.title, description: t.nannies.description, href: "/specialists/nannies" },
    { icon: Wrench, title: t.handymen.title, description: t.handymen.description, href: "/specialists/handymen" },
    { icon: HardHat, title: t.construction.title, description: t.construction.description, href: "/specialists/construction" },
  ];

  return (
    <section id="categories" className="w-full py-8 md:py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-8">
            <h2 className="font-headline text-2xl font-bold tracking-tighter sm:text-3xl">{t.title}</h2>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
          {categories.map((category) => (
            <Link href={category.href} key={category.title}>
                <Card className="transform-gpu transition-all duration-300 hover:-translate-y-1 hover:shadow-lg h-full flex flex-col">
                    <CardHeader className="items-center justify-center text-center p-4 flex-grow">
                        <div className="mb-2 rounded-full bg-primary/10 p-3 text-primary">
                        <category.icon className="h-7 w-7" />
                        </div>
                        <CardTitle className="font-headline text-base md:text-lg">{category.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="text-center p-4 pt-0">
                        <p className="text-muted-foreground text-xs md:text-sm">{category.description}</p>
                    </CardContent>
                </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}


export default function Home() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <div className="flex min-h-[100dvh] flex-col bg-muted/40">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 md:px-6 py-8">
            <div className="mb-8 text-center">
                <h1 className="font-headline text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
                    {t.hero.title}
                </h1>
                <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground md:text-xl">
                    {t.hero.subtitle}
                </p>
            </div>

            <div className="relative mx-auto mb-12 max-w-xl">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Найти специалиста или услугу..." className="w-full rounded-full bg-background py-6 pl-12 pr-4 text-base shadow-sm"/>
            </div>
            
            <CategoriesSection />
        </div>
      </main>
    </div>
  );
}
