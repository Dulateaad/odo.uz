'use client';
import Link from 'next/link';
import { Logo } from '@/components/logo';
import { Github, Twitter, Linkedin } from 'lucide-react';
import { useLanguage } from '@/context/language-context';
import { translations } from '@/locales/translations';


export function Footer() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <footer className="bg-muted py-12">
      <div className="container mx-auto grid grid-cols-1 gap-8 px-4 md:grid-cols-3 md:px-6">
        <div className="flex flex-col gap-4">
          <Link href="#home">
            <Logo />
          </Link>
          <p className="text-muted-foreground">
            {t.footer.tagline}
          </p>
          <div className="flex gap-4">
            <Link href="#" aria-label="Twitter">
              <Twitter className="h-6 w-6 text-muted-foreground transition-colors hover:text-primary" />
            </Link>
            <Link href="#" aria-label="LinkedIn">
              <Linkedin className="h-6 w-6 text-muted-foreground transition-colors hover:text-primary" />
            </Link>
            <Link href="#" aria-label="GitHub">
              <Github className="h-6 w-6 text-muted-foreground transition-colors hover:text-primary" />
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 md:col-span-2 md:grid-cols-3">
          <div>
            <h3 className="font-headline font-semibold">{t.services.title}</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="#services" className="text-muted-foreground hover:text-primary">{t.services.barbers.title}</Link></li>
              <li><Link href="#services" className="text-muted-foreground hover:text-primary">{t.services.nannies.title}</Link></li>
              <li><Link href="#services" className="text-muted-foreground hover:text-primary">{t.services.handymen.title}</Link></li>
              <li><Link href="#services" className="text-muted-foreground hover:text-primary">{t.services.construction.title}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline font-semibold">{t.about.title}</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="#about" className="text-muted-foreground hover:text-primary">{t.footer.ourStory}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline font-semibold">{t.contact.title}</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="#contact" className="text-muted-foreground hover:text-primary">{t.header.contact}</Link></li>
              <li><p className="text-muted-foreground">info@odo.uz</p></li>
              <li><p className="text-muted-foreground">+998 88 000 37 59</p></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="container mx-auto mt-8 border-t pt-8 text-center">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} {t.footer.copyright}
        </p>
      </div>
    </footer>
  );
}
