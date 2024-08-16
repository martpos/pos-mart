'use client';

import { CashRegister, DocumentCashRegister } from '@/models/services/cash-register/data';
import { getCashRegistersService } from '@/services';
import { usePathname } from 'next/navigation';
import { ReactNode, createContext, useContext, useEffect, useState } from 'react';
import { useDictionary } from '../dict';

interface Values {
  boxes: CashRegister[] | undefined | null;
  documentBoxex: DocumentCashRegister | undefined;
  refreshBoxes(): void;
}

export const CashRegistersContext = createContext<Values | null>(null);

export const CashRegistersProvider = ({ children }: { children: ReactNode }) => {
  const [boxes, setBoxes] = useState<CashRegister[] | undefined | null>();
  const [documentBoxex, setDocumentBoxex] = useState<DocumentCashRegister | undefined>();
  const [refresh, setRefresh] = useState(false);
  const path = usePathname();
  const { lang } = useDictionary();

  function refreshBoxes() {
    setRefresh(!refresh);
  }

  async function getCashRegisters() {
    const data = await getCashRegistersService();
    if (data.code === 204) {
      setBoxes(data?.cash_registers?.docs);
      setDocumentBoxex(data?.cash_registers);
    }
  }

  useEffect(() => {
    if (path !== `/${lang}`) {
      getCashRegisters();
    }
  }, [refresh, path, lang]);

  return (
    <CashRegistersContext.Provider
      value={{
        boxes,
        documentBoxex,
        refreshBoxes,
      }}
    >
      {children}
    </CashRegistersContext.Provider>
  );
};

export const useCashRegisters = () => {
  const context = useContext(CashRegistersContext);
  if (!context) throw new Error('useCashRegisters must be used within a CashRegistersProvider');
  return context;
};
