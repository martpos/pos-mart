import {
  getACashRegisterService,
  getOpenCashRegister,
  openCashRegister as openCashRegisterService,
} from '@/services';
import { CashRegister, DataCashRegister } from '@/models';
import { create } from 'zustand';

export interface Store {
  cashRegister: CashRegister | null | undefined;
  dataCashRegister: DataCashRegister | null | undefined;
  isOpenCashRegister: boolean | undefined;
  isLoadingCashRegister: boolean;
  isLoadingOpenCashRegister: boolean;
  getCashRegister: (cash_register_id: string) => Promise<void>;
  openCashRegister: (cash_register_mid: string) => Promise<void>;
  refreshCashRegister: () => void;
}

const initialState = {
  cashRegister: undefined,
  dataCashRegister: undefined,
  isOpenCashRegister: undefined,
  isLoadingCashRegister: true,
  isLoadingOpenCashRegister: false,
};

export const useCashRegisterStore = create<Store>((set) => ({
  ...initialState,
  getCashRegister: async (cash_register_id: string) => {
    set({ isLoadingCashRegister: true });
    const data = await getACashRegisterService(cash_register_id);

    if (data.cash_register) {
      const cashClosing = await getOpenCashRegister(data.cash_register.mid);
      const isOpen = cashClosing.data.document.is_open;
      set({ isOpenCashRegister: isOpen });
    } else {
      set({ isOpenCashRegister: false });
    }

    set({
      dataCashRegister: data,
      cashRegister: data?.cash_register,
      isLoadingCashRegister: false,
    });
  },
  openCashRegister: async (cash_register_mid: string) => {
    set({ isLoadingOpenCashRegister: true });
    const openCashRegisterData = await openCashRegisterService(cash_register_mid);
    set({
      isLoadingOpenCashRegister: false,
      isOpenCashRegister: openCashRegisterData.data.document.is_open,
    });
  },
  refreshCashRegister: () => {
    set({ ...initialState }, true);
  },
}));
