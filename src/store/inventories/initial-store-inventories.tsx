/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { useInventoriesStore } from '@/store';
import { useEffect } from 'react';

export function InitialStoreInventories({ children }: { children?: React.ReactNode }) {
  const { getInventories, inventories } = useInventoriesStore();

  useEffect(() => {
    if (inventories === undefined) {
      getInventories();
    }
  }, [getInventories]);

  return children;
}
