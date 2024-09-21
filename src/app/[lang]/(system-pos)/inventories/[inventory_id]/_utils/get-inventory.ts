import { getAInventoryService } from '@/services';
import { cache } from 'react';
import 'server-only';

export const getInventory = cache(async (id: string) => {
  return await getAInventoryService(id);
});
