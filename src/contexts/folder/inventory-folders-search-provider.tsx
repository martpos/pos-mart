/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { SearchProvider, useSearch } from '@/contexts/search';
import { cn, folder } from '@/models';
import { searchInventoryFoldersService } from '@/services';
import { useParams } from 'next/navigation';

export const InventoryFoldersSearchProvider = ({ children }: cn) => {
  const { inventory_id }: { inventory_id: string } = useParams();
  return (
    <SearchProvider
      funcSearch={async (searchQuery) => {
        const data = await searchInventoryFoldersService(inventory_id, searchQuery);
        return data.folders;
      }}
    >
      {children}
    </SearchProvider>
  );
};

export const useInventoryFoldersSearch = () => {
  const {
    startSearch: searchInventoryFolders,
    clearSearch: clearInventoryFoldersSearch,
    isSearch: isInventoryFoldersSearching,
    results: inventoryFoldersResults,
    setSearchValue: setInventoryFoldersSearchValue,
    searchValue: inventoryFoldersSearchValue,
  } = useSearch<folder[]>();

  return {
    searchInventoryFolders,
    clearInventoryFoldersSearch,
    isInventoryFoldersSearching,
    inventoryFoldersResults,
    setInventoryFoldersSearchValue,
    inventoryFoldersSearchValue,
  };
};
