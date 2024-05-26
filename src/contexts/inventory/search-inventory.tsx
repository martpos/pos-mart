/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { SearchProvider, useSearch } from '@/contexts/search';
import { cn, inventory } from '@/models';
import { searchInventories } from '@/services/pos/inventory';

export const SearchInventoryProvider = ({ children }: cn) => {
  return (
    <SearchProvider
      funcSearch={async (search) => {
        const data = await searchInventories(search);
        return data;
      }}
    >
      {children}
    </SearchProvider>
  );
};

export const useSearchInventory = () => {
  const {
    startSearch: searchInventory,
    clearSearch: clearSearchInventory,
    isSearch: isSearchInventory,
    results: resultsInventory,
    setSearchValue: setSearchValueInventory,
    searchValue: searchValueInventory,
  } = useSearch<inventory[]>();

  return {
    searchInventory,
    clearSearchInventory,
    isSearchInventory,
    resultsInventory,
    setSearchValueInventory,
    searchValueInventory,
  };
};
