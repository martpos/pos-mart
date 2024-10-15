'use client';

import { LogoMart } from '@/components';
import { useMartSession } from '@/contexts';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { MobileMenu } from './mobile-menu';
import { Navigation } from './navigation';
import { AuthAndThemeButtons } from './auth-and-theme-buttons';

export function Header() {
  const { lang }: { lang: string } = useParams();
  const { isAuthenticated } = useMartSession();

  return (
    <header className="sticky h-[64px] top-0 z-50 w-full">
      <div className="flex items-center justify-between px-4 lg:px-28 py-4 bg-background/50 backdrop-blur-sm border-b">
        <div className="flex items-center gap-3 space-x-4">
          <Link href="/" className="flex gap-1">
            <LogoMart size={35} />
          </Link>
          <Navigation lang={lang} />
        </div>
        <div className="flex gap-3 items-center">
          <AuthAndThemeButtons lang={lang} isAuthenticated={isAuthenticated} />
          <MobileMenu lang={lang} isAuthenticated={isAuthenticated} />
        </div>
      </div>
    </header>
  );
}
