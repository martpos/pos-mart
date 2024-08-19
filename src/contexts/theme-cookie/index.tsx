'use client';

import { getCookie, setCookie } from 'cookies-next';
import { useTheme } from 'next-themes';
import { ReactNode, createContext, useEffect } from 'react';

interface Values {}

export const ThemeCookieContext = createContext<Values | null>(null);

export const ThemeCookieProvider = ({ children }: { children: ReactNode }) => {
  const { theme } = useTheme();

  useEffect(() => {
    const isDefaultTheme = getCookie('theme');
    if (!Boolean(isDefaultTheme)) {
      setCookie('theme', theme, {
        expires: new Date(Date.now() + 31536000000),
        path: '/',
      });
      return;
    }
    setCookie('theme', theme);
  }, [theme]);

  return <ThemeCookieContext.Provider value={{}}>{children}</ThemeCookieContext.Provider>;
};
