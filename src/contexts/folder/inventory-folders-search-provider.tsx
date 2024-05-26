/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { SearchProvider } from '@/contexts/search';
import { cn } from '@/models';
import { searchInventoryFoldersService } from '@/services';
import { useParams } from 'next/navigation';

export const InventoryFoldersSearchProvider = ({ children }: cn) => {
  const { inventory_id: inventoryId }: { inventory_id: string } = useParams();
  return (
    <SearchProvider
      funcSearch={async (searchQuery) => {
        const data = await searchInventoryFoldersService(inventoryId, searchQuery);
        return data.folders;
      }}
    >
      {children}
    </SearchProvider>
  );
};
