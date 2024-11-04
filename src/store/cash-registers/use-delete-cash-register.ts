import { CashRegistersDocumentResponse, OptionsDocumentResponse } from '@/models';
import { deleteCashRegistersService } from '@/services/cash-registers';
import { create } from 'zustand';

interface State {
  isDeletingCashRegister: boolean;
  deleteCashRegister: (
    cash_register_id: string,
    options?: OptionsDocumentResponse,
    callback?: (data: CashRegistersDocumentResponse) => void,
  ) => Promise<void>;
}

export const useDeleteCashRegisterStore = create<State>((set) => ({
  isDeletingCashRegister: false,
  deleteCashRegister: async (cash_register_id, options, callback) => {
    set({ isDeletingCashRegister: true });
    deleteCashRegistersService(cash_register_id, options, (data) => {
      set({ isDeletingCashRegister: false });
      callback && callback(data);
    });
  },
}));
