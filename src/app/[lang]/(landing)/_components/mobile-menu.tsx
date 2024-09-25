'use client';

import { Button } from '@/components/ui/button';
import { X, Menu, Sun, Moon } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';

export function MobileMenu({ lang, isAuthenticated }: { lang: string; isAuthenticated: boolean }) {
  const { theme, setTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  return (
    <>
      <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
        {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>
      {mobileMenuOpen && (
        <div className="fixed inset-0 h-screen w-full z-50 bg-background md:hidden">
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
    </>
  );
}
