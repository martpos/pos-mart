import {
  CashRegistersDocumentResponse,
  EntityCashRegisters,
  OptionsDocumentResponse,
} from '@/models';
import { getACashRegisterService } from '@/services/cash-registers';
import { create } from 'zustand';

interface State {
  isLoadingCashRegister: boolean;
  cashRegister: EntityCashRegisters | undefined | null;
  dataCashRegister: CashRegistersDocumentResponse | undefined | null;
  getACashRegister: (
    cash_register_id: string,
    options?: OptionsDocumentResponse,
  ) => Promise<CashRegistersDocumentResponse>;
  refreshACashRegister: (cash_register_id: string) => Promise<CashRegistersDocumentResponse>;
  resetCashRegisterState: () => void;
}

export const useACashRegisterStore = create<State>((set) => ({
  isLoadingCashRegister: true,
  cashRegister: undefined,
  dataCashRegister: undefined,
  getACashRegister: async (cash_register_id, options) => {
    set({ isLoadingCashRegister: true });
    const res = await getACashRegisterService(cash_register_id, options);
    set({ cashRegister: res?.data?.document, dataCashRegister: res, isLoadingCashRegister: false });
    return res;
  },
  refreshACashRegister: async (cash_register_id) => {
    const res = await getACashRegisterService(cash_register_id);
    set({ cashRegister: res?.data?.document, dataCashRegister: res });
    return res;
  },
  resetCashRegisterState: () => {
    set({ isLoadingCashRegister: true, cashRegister: undefined, dataCashRegister: undefined });
  },
}));
