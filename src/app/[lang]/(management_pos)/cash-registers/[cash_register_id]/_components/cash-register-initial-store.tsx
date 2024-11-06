/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { useACashRegisterStore } from '@/store/cash-registers';
import { useParams } from 'next/navigation';
import { useEffect } from 'react';

export function CashRegisterInitialStore({ children }: { children: React.ReactNode }) {
  const { getACashRegister, resetCashRegisterState } = useACashRegisterStore();
  const { cash_register_id }: { cash_register_id: string } = useParams();

  useEffect(() => {
    resetCashRegisterState();
    getACashRegister(cash_register_id);
  }, []);

  return children;
}
