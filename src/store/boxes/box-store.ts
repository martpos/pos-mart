import { CashRegister, DataCashRegister } from '@/models';
import {
  createCashRegistersService,
  DeleteCashRegisterService,
  getACashRegisterService,
  UpdateCashRegisterService,
} from '@/services';
import { create } from 'zustand';

interface BoxState {
  dataBox: DataCashRegister | null | undefined;
  box: CashRegister | null | undefined;
  isLoadingBox: boolean;
  isUpdatingBox: boolean;
  isDeletingBox: boolean;
  isCreatingBox: boolean;
  getBox: (uuid: string) => Promise<void>;
  createBox: (name: string) => Promise<void>;
  updateBox: (uuid: string, name: string) => Promise<void>;
  refreshBox: (uuid: string) => Promise<void>;
  deleteBox: (uuid: string) => Promise<void>;
}

export const useBoxStore = create<BoxState>((set, get) => ({
  dataBox: undefined,
  box: undefined,
  isLoadingBox: true,
  isUpdatingBox: false,
  isDeletingBox: false,
  isCreatingBox: false,

  getBox: async (uuid: string) => {
    set({ isLoadingBox: true });
    const data = await getACashRegisterService(uuid);
    if (data && data.code === 200) {
      set({ dataBox: data, box: data.cash_register });
    } else {
      set({ dataBox: data, box: null });
    }
    set({ isLoadingBox: false });
  },

  createBox: async (name: string) => {
    set({ isCreatingBox: true });
    await createCashRegistersService(name);
    set({ isCreatingBox: false });
  },

  deleteBox: async (uuid: string) => {
    set({ isDeletingBox: true });
    await DeleteCashRegisterService(uuid);
    set({ isDeletingBox: false });
  },

  updateBox: async (uuid: string, name: string) => {
    const { getBox } = get();
    set({ isUpdatingBox: true });
    const data = await UpdateCashRegisterService(uuid, name);
    if (data.code === 200) {
      getBox(uuid);
    }
    set({ isUpdatingBox: false });
  },

  refreshBox: async (uuid: string) => {
    const { getBox } = get();
    getBox(uuid);
  },
}));
