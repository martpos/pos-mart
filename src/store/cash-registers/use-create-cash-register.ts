import {
  CashRegistersDocumentResponse,
  OperationCreateCashRegisters,
  OptionsDocumentResponse,
} from '@/models';
import { createCashRegistersService } from '@/services/cash-registers';
import { create } from 'zustand';

interface State {
  isCreatingCashRegister: boolean;
  createCashRegister: (
    cash_register_data: OperationCreateCashRegisters,
    options?: OptionsDocumentResponse,
    callback?: (data: CashRegistersDocumentResponse) => void,
  ) => Promise<void>;
}

export const useCreateCashRegisterStore = create<State>((set) => ({
  isCreatingCashRegister: false,
  createCashRegister: async (cash_register_data, options, callback) => {
    set({ isCreatingCashRegister: true });
    await createCashRegistersService(cash_register_data, options, (data) => {
      set({ isCreatingCashRegister: false });
      callback && callback(data);
    });
  },
}));
