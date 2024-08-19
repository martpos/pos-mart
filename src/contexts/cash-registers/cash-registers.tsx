/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { CashRegister, DataCashRegister, DocumentCashRegister } from '@/models/services/cash-register/data';
import { getCashRegistersService } from '@/services';
import { usePathname } from 'next/navigation';
import { ReactNode, createContext, useContext, useEffect, useState } from 'react';
import { useDictionary } from '../dict';

interface Values {
  boxes: CashRegister[] | undefined | null;
  documentBoxex: DocumentCashRegister | undefined;
  dataBoxex: DataCashRegister | undefined;
  refreshBoxes(): void;
}

export const CashRegistersContext = createContext<Values | null>(null);

export const CashRegistersProvider = ({ children }: { children: ReactNode }) => {
  const [boxes, setBoxes] = useState<CashRegister[] | undefined | null>();
  const [documentBoxex, setDocumentBoxex] = useState<DocumentCashRegister | undefined>();
  const [dataBoxex, setDataBoxex] = useState<DataCashRegister | undefined>();
  const [refresh, setRefresh] = useState(false);
  const path = usePathname();
  const { lang } = useDictionary();

  function refreshBoxes() {
    setRefresh(!refresh);
  }

  async function getCashRegisters() {
    if (path !== `/${lang}`) {
      const data = await getCashRegistersService();
      setBoxes(data?.cash_registers?.docs);
      setDocumentBoxex(data?.cash_registers);
      setDataBoxex(data);
    }
  }

  useEffect(() => {
    getCashRegisters();
  }, [refresh]);

  return (
    <CashRegistersContext.Provider
      value={{
        boxes,
        documentBoxex,
        refreshBoxes,
        dataBoxex,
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
