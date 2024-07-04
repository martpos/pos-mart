'use client';

import { ReactNode, createContext, useContext } from 'react';

export interface Session {
  id: string;
  image: string;
  name: string;
  email: string;
}

interface Values {
  session: Session;
  isAuth: boolean;
}

export const SessionContext = createContext<Values | null>(null);

export const SessionProvider = ({
  children,
  data,
  isAuth,
}: {
  children: ReactNode;
  data: Session;
  isAuth: boolean;
}) => {
  return <SessionContext.Provider value={{ session: data, isAuth }}>{children}</SessionContext.Provider>;
};

export const useSession = () => {
  const context = useContext(SessionContext);
  if (!context) throw new Error('useSession must be used within a SessionProvider');
  return context;
};
