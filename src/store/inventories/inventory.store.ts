import { Inventory, ResponseInventory } from '@/models/services';
import { getInventoryService } from '@/services';
import { create } from 'zustand';

type State = {
  inventory: Inventory | undefined;
  dataInventory: ResponseInventory | undefined;
  isLoadingInventory: boolean;
  last_inventory_id: string | undefined;
};

type Actions = {
  getInventory: (inventory_id: string) => void;
  refreshInventory: (inventory_id: string, callback?: (data: ResponseInventory) => void) => void;
  setInventory: (inventory: Inventory | undefined) => void;
  resetInventory: () => void;
};

const initialState: State = {
  inventory: undefined,
  isLoadingInventory: true,
  dataInventory: undefined,
  last_inventory_id: undefined,
};

export const useInventoryStore = create<State & Actions>((set) => ({
  ...initialState,
  setInventory: (inventory) => {
    set({
      inventory: undefined,
      dataInventory: undefined,
      isLoadingInventory: false,
      last_inventory_id: inventory?.mmid,
    });
    set({
      inventory,
      dataInventory: {
        code: 200,
        is_error: false,
        message: 'Inventory found',
        data: inventory
          ? {
              document: inventory,
            }
          : undefined,
      },
    });
  },
  getInventory: async (inventory_id: string) => {
    set({
      isLoadingInventory: true,
      last_inventory_id: inventory_id,
    });
    const res = await getInventoryService(inventory_id);

    set({ dataInventory: res });
    if (res.data) {
      set({ inventory: res.data.document });
    }

    set({ isLoadingInventory: false });
  },
  refreshInventory: async (inventory_id: string, callback) => {
    set({ last_inventory_id: inventory_id });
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
