'use client';

import {
  CashRegistersPaginationResponse,
  OptionsPaginationResponse,
  Pagination,
  ResponsePaginateDocumentCashRegisters,
} from '@/models';
import { getCashRegistersService } from '@/services/cash-registers';
import { create } from 'zustand';

interface State {
  isLoadingCashRegisters: boolean;
  cashRegisters: Pagination<ResponsePaginateDocumentCashRegisters> | undefined | null;
  dataCashRegisters: CashRegistersPaginationResponse | undefined | null;
  getCashRegisters: (
    options?: OptionsPaginationResponse,
  ) => Promise<CashRegistersPaginationResponse>;
  refreshCashRegisters: () => Promise<CashRegistersPaginationResponse>;
  resetCashRegistersState: () => void;
}

export const useCashRegistersStore = create<State>((set) => ({
  isLoadingCashRegisters: true,
  cashRegisters: undefined,
  dataCashRegisters: undefined,
  getCashRegisters: async (options) => {
    set({ isLoadingCashRegisters: true });
    const res = await getCashRegistersService(options);
    set({
      cashRegisters: res?.data?.pagination || [],
      dataCashRegisters: res,
      isLoadingCashRegisters: false,
    });
    return res;
  },
  refreshCashRegisters: async () => {
    const res = await getCashRegistersService();
    set({
      cashRegisters: res?.data?.pagination,
      dataCashRegisters: res,
    });
    return res;
  },
  resetCashRegistersState: () => {
    set({ isLoadingCashRegisters: true, cashRegisters: undefined, dataCashRegisters: undefined });
  },
}));
