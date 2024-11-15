import { CreateInventory } from '@/models/services';
import { createInventoryService } from '@/services';
import { create } from 'zustand';

type State = {
  isCreatingInventory: boolean;
};

type Actions = {
  createInventory: (inventory: CreateInventory) => void;
};

const initialState: State = {
  isCreatingInventory: false,
};

export const useCreateInventoryStore = create<State & Actions>((set) => ({
  ...initialState,
  async createInventory(inventory) {
    await createInventoryService(inventory, () => {
      set({ isCreatingInventory: true });
    });
  },
}));
