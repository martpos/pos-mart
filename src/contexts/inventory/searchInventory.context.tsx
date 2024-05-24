/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { SearchProvider, useSearch } from "@/contexts/search";
import { cn, inventory } from "@/models";
import { searchInventories } from "@/services/pos/inventory";

const ProviderSearchInventory = ({ children }: cn) => {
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

const useSearchInventory = () => {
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

export { ProviderSearchInventory, useSearchInventory };
