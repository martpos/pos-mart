import { docsInventory, GetInventoriesResponse, inventory } from '@/models';
import { getInventoriesService } from '@/services';
import { create } from 'zustand';

interface InventoriesState {
  dataInventories: GetInventoriesResponse | null | undefined;
  paginationInventories: docsInventory | null | undefined;
  inventories: inventory[] | null | undefined;
  isLoadingInventories: boolean;
  getInventories: () => Promise<void>;
  refreshInventories: () => void;
}

export const useInventoriesStore = create<InventoriesState>((set, get) => ({
  dataInventories: undefined,
  paginationInventories: undefined,
  inventories: undefined,
  isLoadingInventories: true,
  getInventories: async () => {
    set({ isLoadingInventories: true });
    const data = await getInventoriesService();
    if (data && data.code === 204) {
      set({
        dataInventories: data,
        inventories: data.inventory?.docs,
        paginationInventories: data.inventory,
      });
    } else {
      set({
        dataInventories: data,
        inventories: null,
        paginationInventories: null,
      });
    }
    set({ isLoadingInventories: false });
  },
  refreshInventories: () => {
    const { getInventories } = get();
    getInventories();
  },
}));
