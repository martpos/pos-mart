/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { SearchProvider, useSearch } from "@/contexts/search";
import { cn, folder } from "@/models";
import { searchInventoryFoldersService } from "@/services";
import { useParams } from "next/navigation";

const ProviderSearchInventoryFolders = ({ children }: cn) => {
  const { inventory_id }: { inventory_id: string } = useParams();
  return (
    <SearchProvider
      funcSearch={async (search) => {
        const data = await searchInventoryFoldersService(inventory_id, search);
        return data.folders;
      }}
    >
      {children}
    </SearchProvider>
  );
};

const useSearchInventoryFolders = () => {
  const {
    startSearch: searchInventoryFolders,
    clearSearch: clearSearchInventoryFolders,
    isSearch: isSearchInventoryFolders,
    results: resultsInventoryFolders,
    setSearchValue: setSearchValueInventoryFolders,
    searchValue: searchValueInventoryFolders,
  } = useSearch<folder[]>();

  return {
    searchInventoryFolders,
    clearSearchInventoryFolders,
    isSearchInventoryFolders,
    resultsInventoryFolders,
    setSearchValueInventoryFolders,
    searchValueInventoryFolders,
  };
};

export { ProviderSearchInventoryFolders, useSearchInventoryFolders };
