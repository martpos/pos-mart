import { ResponseInventory, UpdateInventory } from '@/models/services';
import { updateInventoryService } from '@/services';
import { create } from 'zustand';

type State = {
  isUpdatingInventory: boolean;
};

type Actions = {
  updateInventory: (
    data: UpdateInventory,
    inventory_id: string,
    callback?: (data: ResponseInventory) => void,
  ) => Promise<void>;
};

const initialState: State = {
  isUpdatingInventory: false,
};

export const useUpdateInventoryStore = create<State & Actions>((set) => ({
  ...initialState,
  updateInventory: async (data, inventory_id, callback) => {
    set({ isUpdatingInventory: true });
    await updateInventoryService(data, inventory_id, (data) => {
      set({ isUpdatingInventory: false });
      if (callback) {
        callback(data);
      }
    });
  },
}));
