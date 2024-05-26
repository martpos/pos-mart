import { useSearch } from '@/contexts/search';
import { inventory } from '@/models';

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
