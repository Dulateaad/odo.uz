import Image from 'next/image';
import Link from 'next/link';
import {
  Scissors,
  Baby,
  Wrench,
  HardHat,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Header } from '@/components/landing/header';
import { Footer } from '@/components/landing/footer';
import { ContactForm } from '@/components/landing/contact-form';

function HeroSection() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');

  return (
    <section id="home" className="relative h-[calc(100vh-5rem)] w-full">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
        <div className="container px-4 md:px-6">
          <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Найдите проверенного специалиста
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-200 md:text-xl">
            ODO.UZ - ваш надежный помощник для решения бытовых и бизнес-задач в Узбекистане.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href="#services">Найти специалиста</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-black">
              <Link href="#about">О сервисе</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  const aboutImage = PlaceHolderImages.find((img) => img.id === 'about');

  return (
    <section id="about" className="w-full bg-background py-16 md:py-24">
      <div className="container mx-auto grid items-center gap-8 px-4 md:grid-cols-2 md:gap-16 md:px-6">
        <div className="flex flex-col gap-4">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">О нас</h2>
          <p className="text-muted-foreground md:text-xl/relaxed">
            ODO.UZ создан, чтобы помочь вам быстро и безопасно находить надежных исполнителей для любых задач — от ремонта до ухода за детьми.
          </p>
          <p className="text-muted-foreground md:text-xl/relaxed">
            Наша миссия — сделать вашу жизнь проще, предоставляя удобный сервис и гарантируя качество услуг. Мы объединяем клиентов и проверенных специалистов.
          </p>
        </div>
        <div className="relative h-80 w-full overflow-hidden rounded-lg shadow-lg">
          {aboutImage && (
            <Image
              src={aboutImage.imageUrl}
              alt={aboutImage.description}
              fill
              className="object-cover"
              data-ai-hint={aboutImage.imageHint}
            />
          )}
        </div>
      </div>
    </section>
  );
}

const services = [
  { icon: Scissors, title: "Барберы", description: "Профессиональные барберы с выездом на дом." },
  { icon: Baby, title: "Няни", description: "Опытные и заботливые няни для ваших детей." },
  { icon: Wrench, title: "Мастера по дому", description: "Электрики, сантехники и мастера на все руки." },
  { icon: HardHat, title: "Строительные бригады", description: "Комплексный ремонт и строительство от надежных команд." },
];

function ServicesSection() {
  return (
    <section id="services" className="w-full bg-muted py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Наши Услуги</h2>
          <p className="mt-4 text-muted-foreground md:text-xl">
            Мы предлагаем широкий спектр услуг для решения ваших бытовых задач.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <Card key={service.title} className="transform-gpu transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <CardHeader className="items-center">
                <div className="mb-4 rounded-full bg-primary/10 p-4 text-primary">
                  <service.icon className="h-8 w-8" />
                </div>
                <CardTitle className="font-headline">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="w-full bg-background py-16 md:py-24">
      <div className="container mx-auto grid gap-12 px-4 md:grid-cols-2 md:px-6">
        <div className="flex flex-col justify-center gap-6">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Свяжитесь с нами</h2>
          <p className="max-w-md text-muted-foreground md:text-xl">
            Есть вопросы или предложения? Мы всегда на связи. Заполните форму или используйте контактные данные ниже.
          </p>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <Mail className="h-6 w-6 text-primary" />
              <p className="text-lg">info@odo.uz</p>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="h-6 w-6 text-primary" />
              <p className="text-lg">+998 12 345 67 89</p>
            </div>
            <div className="flex items-center gap-4">
              <MapPin className="h-6 w-6 text-primary" />
              <p className="text-lg">г. Ташкент, Узбекистан</p>
            </div>
          </div>
        </div>
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Отправьте нам сообщение</CardTitle>
              <CardDescription>Мы ответим вам в ближайшее время.</CardDescription>
            </CardHeader>
            <CardContent>
              <ContactForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-[100dvh] flex-col bg-background">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
