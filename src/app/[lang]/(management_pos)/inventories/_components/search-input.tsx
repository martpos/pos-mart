'use client';

import { InputSearch } from '@/components';
import { useSearchInventory } from '@/contexts';

export function SearchInput() {
  const { searchInventory, setSearchValueInventory, clearSearchInventory, isSearchInventory } = useSearchInventory();

  return (
    <InputSearch
      onSubmit={searchInventory}
      onChange={(search) => {
        setSearchValueInventory(search);
      }}
      clear={clearSearchInventory}
      placeholder="Search inventory"
      isSearch={isSearchInventory}
    />
  );
}
