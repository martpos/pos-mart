'use client';

import { decodeToken } from '@/utilities/decode-token-jwt';
import { deleteCookie } from 'cookies-next';
import { usePathname, useRouter } from 'next/navigation';
import { ReactNode, createContext, useContext, useEffect, useState } from 'react';
import { useDictionary } from '../dict';

export interface Session {
  id: string;
  image: string;
  name: string;
  email: string;
}

interface Values {
  session: Session;
  isAuthenticated: boolean;
  leaveApp(): void;
}

export const MartSessionContext = createContext<Values | null>(null);

export const MartSessionProvider = ({ children }: { children: ReactNode }) => {
  const [session, setSession] = useState<Session>();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const { push } = useRouter();
  const { lang } = useDictionary();
  const path = usePathname();

  useEffect(() => {
    const tokenData = decodeToken();
    if (tokenData) {
      setSession(tokenData);
      setIsAuthenticated(true);
      return;
    }
    setIsAuthenticated(false);
  }, [path]);

  function leaveApp() {
    deleteCookie('_Secure-mart-auth.session.token', {
      domain: process.env.COOKIE_DOMAIN ?? '.mart.lat',
      path: '/',
      expires: new Date(0),
    });
    deleteCookie('mart-auth.session-token', {
      domain: process.env.COOKIE_DOMAIN ?? '.mart.lat',
      path: '/',
      expires: new Date(0),
    });
    push(`/${lang}`);
  }

  return (
    <MartSessionContext.Provider value={{ session: session!, isAuthenticated, leaveApp }}>
      {children}
    </MartSessionContext.Provider>
  );
};

export const useMartSession = () => {
  const context = useContext(MartSessionContext);
  if (!context) throw new Error('useMartSession must be used within a MartSessionProvider');
  return context;
};
