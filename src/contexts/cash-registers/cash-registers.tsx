'use client';

import { ReactNode, createContext, useContext } from 'react';

interface Values {}

export const CashRegistersContext = createContext<Values | null>(null);

export const CashRegistersProvider = ({ children }: { children: ReactNode }) => {
  return <CashRegistersContext.Provider value={{}}>{children}</CashRegistersContext.Provider>;
};

export const useCashRegisters = () => {
  const context = useContext(CashRegistersContext);
  if (!context) throw new Error('useCashRegisters must be used within a CashRegistersProvider');
  return context;
};
