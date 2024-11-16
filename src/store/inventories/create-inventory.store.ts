import { CreateInventory, ResponseInventory } from '@/models/services';
import { createInventoryService } from '@/services';
import { create } from 'zustand';

type State = {
  isCreatingInventory: boolean;
};

type Actions = {
  createInventory: (
    inventory: CreateInventory,
    callback?: (data: ResponseInventory) => void,
  ) => void;
};

const initialState: State = {
  isCreatingInventory: false,
};

export const useCreateInventoryStore = create<State & Actions>((set) => ({
  ...initialState,
  async createInventory(inventory, callback) {
    set({ isCreatingInventory: true });
    await createInventoryService(inventory, (data) => {
      if (callback) {
        callback(data);
      }
      set({ isCreatingInventory: false });
    });
  },
}));
