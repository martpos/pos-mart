/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { useCashRegistersStore } from '@/store/cash-registers';
import React, { useEffect } from 'react';

export function CashRegistersInitialStore({ children }: { children: React.ReactNode }) {
  const { getCashRegisters, dataCashRegisters } = useCashRegistersStore();

  useEffect(() => {
    if (dataCashRegisters === undefined) {
      getCashRegisters();
    }
  }, [dataCashRegisters]);

  return children;
}
