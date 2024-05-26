/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { SearchProvider } from '@/contexts/search';
import { cn } from '@/models';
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
