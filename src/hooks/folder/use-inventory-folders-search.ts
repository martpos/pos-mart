import { useSearch } from '@/contexts/search';
import { folder } from '@/models';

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
