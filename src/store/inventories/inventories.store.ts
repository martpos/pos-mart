'use client';

import { DEFAULT_PAGINATION } from '@/data';
import { Inventory, Pagination } from '@/models/services';
import { getInventoriesService } from '@/services';
import { create } from 'zustand';

type State = {
  inventories: Inventory[] | undefined;
  paginationInventories: Pagination<Inventory> | undefined;
  isLoadingInventories: boolean;
};

type Actions = {
  getInventories: () => void;
  resetInventories: () => void;
  refreshInventories: () => void;
  updateLocalInventory: (data: Inventory, inventory_id: string) => void;
  deleteLocalInventory: (inventory_id: string) => boolean;
};

const initialState: State = {
  inventories: undefined,
  isLoadingInventories: false,
  paginationInventories: undefined,
};

export const useInventoriesStore = create<State & Actions>((set, get) => ({
  ...initialState,
  resetInventories: () => set(initialState),
  async getInventories() {
    set({ isLoadingInventories: true });
    const res = await getInventoriesService();
    if (res.data) {
      set({
        inventories: res.data.pagination?.docs || [],
        paginationInventories: res.data.pagination,
        isLoadingInventories: false,
      });
      return;
    }
    set({
      inventories: [],
      paginationInventories: DEFAULT_PAGINATION,
      isLoadingInventories: false,
    });
  },
  async refreshInventories() {
    const res = await getInventoriesService();
    if (res.data) {
      set({
        inventories: res.data.pagination?.docs || [],
        paginationInventories: res.data.pagination,
      });
      return;
    }
    set({
      inventories: [],
      paginationInventories: DEFAULT_PAGINATION,
    });
  },
  updateLocalInventory(data, inventory_id) {
    const { inventories, paginationInventories } = get();

    if (!inventories) return;

    const updatedInventories = inventories.map((inventory) =>
      inventory.mmid === inventory_id ? { ...inventory, ...data } : inventory,
    );

    set({
      inventories: updatedInventories,
    });

    if (paginationInventories) {
      set({
        paginationInventories: {
          ...paginationInventories,
          docs: updatedInventories,
        },
      });
    }
  },
  deleteLocalInventory(inventory_id) {
    const { inventories, paginationInventories } = get();

    if (!inventories) return false;

    const updatedInventories = inventories.filter((inventory) => inventory.mmid !== inventory_id);

    const isDeleted = updatedInventories.length < inventories.length;

    if (isDeleted) {
      set({ inventories: updatedInventories });

      if (paginationInventories) {
        set({
          paginationInventories: {
            ...paginationInventories,
            docs: updatedInventories,
          },
        });
      }
    }

    return isDeleted;
  },
}));
