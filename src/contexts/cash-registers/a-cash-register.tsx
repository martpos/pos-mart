/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { CashRegister, DataCashRegister } from '@/models/services/cash-register/data';
import { getACashRegisterService } from '@/services';
import { useParams } from 'next/navigation';
import { ReactNode, createContext, useContext, useEffect, useState } from 'react';

interface Values {
  getACashRegister(): void;
  refreshCashRegister(): void;
  aCashRegister: CashRegister | null | undefined;
  documentACashRegister: DataCashRegister | undefined;
}

export const ACashRegisterContext = createContext<Values | null>(null);

export const ACashRegisterProvider = ({ children }: { children: ReactNode }) => {
  const [aCashRegister, setACashRegister] = useState<CashRegister | undefined | null>();
  const [documentACashRegister, setDocumentACashRegister] = useState<DataCashRegister>();
  const [refresh, setRefresh] = useState(false);
  const { cash_register_id }: { cash_register_id: string } = useParams();

  async function getACashRegister() {
    const data = await getACashRegisterService(cash_register_id);
    setACashRegister(data.cash_register);
    setDocumentACashRegister(data);
  }

  function refreshCashRegister() {
    setRefresh(!refresh);
  }

  useEffect(() => {
    getACashRegister();
  }, [refresh, cash_register_id]);

  return (
    <ACashRegisterContext.Provider
      value={{ getACashRegister, refreshCashRegister, aCashRegister, documentACashRegister }}
    >
      {children}
    </ACashRegisterContext.Provider>
  );
};

export const useACashRegister = () => {
  const context = useContext(ACashRegisterContext);
  if (!context) throw new Error('useACashRegister must be used within a ACashRegisterProvider');
  return context;
};
