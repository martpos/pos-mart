import { getACashRegisterService, getOpenCashRegister } from '@/services';
import { create } from 'zustand';

export interface Store {
  cashRegister: any;
  dataCashRegister: any;
  isOpenCashRegister: any;
  isLoadingCashRegister: any;
  getCashRegister: (cash_register_id: string) => Promise<void>;
  refreshCashRegister: () => void;
}

const initialState = {
  cashRegister: undefined,
  dataCashRegister: undefined,
  isOpenCashRegister: undefined,
  isLoadingCashRegister: true,
};

export const useCashRegister = create<Store>((set) => ({
  ...initialState,
  getCashRegister: async (cash_register_id: string) => {
    set({ isLoadingCashRegister: true });
    const data = await getACashRegisterService(cash_register_id);
    const cashClosing = await getOpenCashRegister(cash_register_id);
    const isOpen = !cashClosing.is_error && cashClosing.data.document.is_open;
    set({
      dataCashRegister: data,
      cashRegister: data?.cash_register,
      isOpenCashRegister: isOpen,
      isLoadingCashRegister: false,
    });
  },
  refreshCashRegister: () => {
    set({ ...initialState }, true);
  },
}));
