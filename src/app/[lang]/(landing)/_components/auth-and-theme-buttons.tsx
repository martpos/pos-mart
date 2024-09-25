'use client';

import { Button } from '@/components/ui/button';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export function AuthAndThemeButtons({ lang, isAuthenticated }: { lang: string; isAuthenticated: boolean }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null; // Evitar renderizado hasta que el componente esté montado en el cliente
  }

  return (
    <div className="flex items-center max-md:hidden space-x-4">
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
    </div>
  );
}
