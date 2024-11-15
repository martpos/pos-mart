/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { useInventoriesStore } from '@/store';
import { useEffect } from 'react';
import { CardInventory } from './card-inventory';

export function ListInventories() {
  const { isLoadingInventories, getInventories, paginationInventories } = useInventoriesStore();

  useEffect(() => {
    if (paginationInventories === undefined) {
      getInventories();
    }
  }, [undefined]);

  if (!paginationInventories || isLoadingInventories) {
    return <div>loading...</div>;
  }

  if (paginationInventories.total_items === 0) {
    return <div>no inventories</div>;
  }

  if (paginationInventories.docs.length === 0) {
    return <div>No more inventories</div>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {paginationInventories.docs.map((inventory) => (
        <CardInventory key={inventory.mmid} inventory={inventory} />
      ))}
    </div>
  );
}
