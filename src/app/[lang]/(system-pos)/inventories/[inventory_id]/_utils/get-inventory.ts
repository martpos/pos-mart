import { getAInventoryService } from '@/services';
import { cache } from 'react';
import 'server-only';

export const preloadInventory = (id: string) => {
  void getInventory(id);
};

export const getInventory = cache(async (id: string) => {
  return await getAInventoryService(id);
});
