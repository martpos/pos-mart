import {
  CashRegistersDocumentResponse,
  OperationUpdateCashRegisters,
  OptionsDocumentResponse,
} from '@/models';
import { updateCashRegistersService } from '@/services/cash-registers';
import { create } from 'zustand';

interface State {
  isUpdatingCashRegister: boolean;
  updateCashRegister: (
    cash_register_id: string,
    cash_register_data: OperationUpdateCashRegisters,
    options?: OptionsDocumentResponse,
    callback?: (data: CashRegistersDocumentResponse) => void,
  ) => Promise<void>;
}

export const useUpdateCashRegisterStore = create<State>((set) => ({
  isUpdatingCashRegister: false,
  updateCashRegister: async (cash_register_id, cash_register_data, options, callback) => {
    set({ isUpdatingCashRegister: true });
    updateCashRegistersService(cash_register_id, cash_register_data, options, (data) => {
      set({ isUpdatingCashRegister: false });
      callback && callback(data);
    });
  },
}));
