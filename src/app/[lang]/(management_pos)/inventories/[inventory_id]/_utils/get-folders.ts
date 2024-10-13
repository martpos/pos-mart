import { getInventoryFoldersService } from '@/services';
import { cache } from 'react';
import 'server-only';

export const getFolders = cache(async (id: string) => {
  return await getInventoryFoldersService(id);
});
