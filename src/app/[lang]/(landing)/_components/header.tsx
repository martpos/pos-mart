'use client';

import { LogoMart, MARTPOS } from '@/components';
import { Button } from '@/components/ui/button';
import { useMartSession } from '@/contexts';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from 'next-themes';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

export function Header() {
  const { theme, setTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { lang }: { lang: string } = useParams();
  const { isAuthenticated } = useMartSession();

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="flex items-center justify-between px-6 py-4 bg-background/80 backdrop-blur-sm border-b">
        <div className="flex items-center gap-3 space-x-4">
          <Link href="/" className="flex gap-1">
            <LogoMart size={35} />
            <MARTPOS size={20} />
          </Link>
          <nav className="hidden md:flex space-x-4">
            <Link href={`/${lang}`} className="text-sm text-foreground/80 hover:text-foreground">
              Home
            </Link>
            <Link href={`/${lang}/pricing`} className="text-sm text-foreground/80 hover:text-foreground">
              Pricing
            </Link>
          </nav>
        </div>
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="hidden md:inline-flex"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
          {isAuthenticated ? (
            <Button asChild>
              <Link href={`/${lang}/dashboard`}>Enter</Link>
            </Button>
          ) : (
            <Button asChild>
              <a href={`https://accounts.mart.lat/${lang}/login`}>Login</a>
            </Button>
          )}
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-background md:hidden">
          <div className="flex flex-col h-full">
            <div className="flex justify-end p-4">
              <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>
            <nav className="flex flex-col items-center justify-center flex-grow space-y-8 p-4">
              <Link href={`/${lang}`} className="text-xl font-medium" onClick={() => setMobileMenuOpen(false)}>
                Home
              </Link>
              <Link href={`/${lang}/pricing`} className="text-xl font-medium" onClick={() => setMobileMenuOpen(false)}>
                Pricing
              </Link>
              {isAuthenticated ? (
                <Button onClick={() => setMobileMenuOpen(false)} asChild>
                  <Link href={`/${lang}/dashboard`}>Enter</Link>
                </Button>
              ) : (
                <Button onClick={() => setMobileMenuOpen(false)}>
                  <a href={`https://accounts.mart.lat/${lang}/login`}>Login</a>
                </Button>
              )}
              <Button
                variant="ghost"
                size="lg"
                onClick={() => {
                  setTheme(theme === 'dark' ? 'light' : 'dark');
                  setMobileMenuOpen(false);
                }}
                className="text-xl flex gap-1"
              >
                {theme === 'dark' ? <Sun className="h-4 w-4 stroke-1" /> : <Moon className="h-4 w-4 stroke-1" />}
                Toggle theme
              </Button>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
