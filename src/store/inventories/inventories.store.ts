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
};

const initialState: State = {
  inventories: undefined,
  isLoadingInventories: false,
  paginationInventories: undefined,
};

export const useInventoriesStore = create<State & Actions>((set) => ({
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
}));
