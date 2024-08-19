'use client';

import { ThemeCookieProvider } from '@/contexts/theme-cookie';
import { ThemeProvider } from '.';
import { Toaster } from 'sonner';

export function Providers({ children }: { children?: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
      <ThemeCookieProvider>{children}</ThemeCookieProvider>
      <Toaster position="top-center" />
    </ThemeProvider>
  );
}
