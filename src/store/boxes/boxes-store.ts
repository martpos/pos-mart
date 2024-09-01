import { CashRegister, DataCashRegister, DocumentCashRegister } from '@/models';
import { getCashRegistersService } from '@/services';
import { create } from 'zustand';

interface BoxesState {
  dataBoxes: DataCashRegister | null | undefined;
  paginationBoxes: DocumentCashRegister | null | undefined;
  boxes: CashRegister[] | null | undefined;
  isLoadingBoxes: boolean;
  getBoxes: () => Promise<void>;
  refreshBoxes: () => void;
}

export const useBoxesStore = create<BoxesState>((set, get) => ({
  dataBoxes: undefined,
  paginationBoxes: undefined,
  boxes: undefined,
  isLoadingBoxes: true,
  getBoxes: async () => {
    set({ isLoadingBoxes: true });
    const data = await getCashRegistersService();
    if (data && data.code === 204) {
      set({
        dataBoxes: data,
        boxes: data.cash_registers.docs,
        paginationBoxes: data.cash_registers,
      });
    } else {
      set({
        dataBoxes: data,
        boxes: null,
        paginationBoxes: null,
      });
    }
    set({ isLoadingBoxes: false });
  },
  refreshBoxes: () => {
    const { getBoxes } = get();
    getBoxes();
  },
}));
