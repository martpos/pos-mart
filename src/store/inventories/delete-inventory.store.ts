import { ResponseInventory } from '@/models/services';
import { deleteInventoryService } from '@/services';
import { create } from 'zustand';

type State = {
  isDeletingInventory: boolean;
};

type Actions = {
  deleteInventory: (inventory_id: string, callback?: (data: ResponseInventory) => void) => void;
};

const initialState: State = {
  isDeletingInventory: false,
};

export const useDeleteInventoryStore = create<State & Actions>((set) => ({
  ...initialState,
  async deleteInventory(inventory_id, callback) {
    set({ isDeletingInventory: true });
    await deleteInventoryService(inventory_id, (data) => {
      if (callback) {
        callback(data);
      }
      set({ isDeletingInventory: false });
    });
  },
}));
