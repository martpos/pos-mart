import { Inventory, ResponseInventory } from '@/models/services';
import { getInventoryService } from '@/services';
import { create } from 'zustand';

type State = {
  inventory: Inventory | undefined;
  dataInventory: ResponseInventory | undefined;
  isLoadingInventory: boolean;
};

type Actions = {
  getInventory: (inventory_id: string) => void;
  refreshInventory: (inventory_id: string, callback?: (data: ResponseInventory) => void) => void;
  setInventory: (inventory: Inventory) => void;
  resetInventory: () => void;
};

const initialState: State = {
  inventory: undefined,
  isLoadingInventory: true,
  dataInventory: undefined,
};

export const useInventoryStore = create<State & Actions>((set) => ({
  ...initialState,
  setInventory: (inventory: Inventory) => {
    set({ inventory: undefined, isLoadingInventory: false });
    set({ inventory });
  },
  getInventory: async (inventory_id: string) => {
    set({ isLoadingInventory: true });
    const res = await getInventoryService(inventory_id);

    set({ dataInventory: res });
    if (res.data) {
      set({ inventory: res.data.document });
    }

    set({ isLoadingInventory: false });
  },
  refreshInventory: async (inventory_id: string, callback) => {
    const res = await getInventoryService(inventory_id);
    set({ dataInventory: res });
    if (res.data && callback) {
      callback(res);
    }
    if (res.data) {
      set({ inventory: res.data.document });
    }
  },
  resetInventory: () => set(initialState),
}));
