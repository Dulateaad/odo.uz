'use client';

import Link from 'next/link';
import { Logo } from '@/components/logo';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, User } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useLanguage } from '@/context/language-context';
import { translations } from '@/locales/translations';
import { LanguageSwitcher } from '@/components/language-switcher';
import { useUser } from '@/firebase';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { language } = useLanguage();
  const { user, isUserLoading } = useUser();
  const t = translations[language].header;

  const navLinks = [
    { href: '/', label: t.home },
    { href: '/orders', label: "Заказы" },
    { href: '/become-specialist', label: "Стать специалистом" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled ? 'bg-background/80 shadow-md backdrop-blur-lg' : 'bg-background'
      }`}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
           {isUserLoading ? null : user ? (
             <Button asChild variant="ghost" size="icon">
                <Link href="/profile">
                  <User />
                  <span className="sr-only">Профиль</span>
                </Link>
            </Button>
           ) : (
            <Button asChild className="hidden md:flex">
              <Link href="/login">{t.contact}</Link>
            </Button>
           )}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Открыть меню</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="grid gap-6 p-6">
                <Link href="/" onClick={() => setOpen(false)}>
                  <Logo />
                </Link>
                <nav className="grid gap-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="text-lg font-medium text-foreground/80 transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
                {isUserLoading ? null : user ? (
                    <Button asChild>
                        <Link href="/profile" onClick={() => setOpen(false)}>Профиль</Link>
                    </Button>
                ) : (
                    <Button asChild>
                        <Link href="/login" onClick={() => setOpen(false)}>{t.contact}</Link>
                    </Button>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
