/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { useInventoriesStore } from '@/store';
import { useEffect, useState } from 'react';
import { CardInventory } from './card-inventory';
import { useSearchParams } from 'next/navigation';
import { Inventory } from '@/models/services';

export function ListInventories() {
  const { isLoadingInventories, getInventories, paginationInventories } = useInventoriesStore();
  const searchParams = useSearchParams();
  const search = searchParams.get('search');
  const [filteredInventories, setFilteredInventories] = useState<Inventory[] | undefined>(
    undefined,
  );

  useEffect(() => {
    if (!paginationInventories) {
      // Si el estado inicial está vacío, realiza la primera petición.
      getInventories();
    }
  }, []);

  useEffect(() => {
    if (search && paginationInventories) {
      const localResults = paginationInventories.docs.filter((inventory) =>
        inventory.name.toLowerCase().includes(search.toLowerCase()),
      );

      if (localResults.length > 0) {
        setFilteredInventories(localResults);
      } else {
        // Implement searcht to api
        setFilteredInventories([]);
      }
    } else if (paginationInventories) {
      setFilteredInventories(paginationInventories.docs);
    }
  }, [search, paginationInventories]);

  if (isLoadingInventories) {
    return <div>Loading...</div>;
  }

  if (!paginationInventories || isLoadingInventories || filteredInventories === undefined) {
    return <div>Loading...</div>;
  }

  if (paginationInventories.total_items === 0) {
    return <div>No inventories found</div>;
  }

  if (paginationInventories.docs.length === 0) {
    return <div>No more inventories</div>;
  }

  if (!filteredInventories.length) {
    return <div>No inventories found</div>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredInventories.map((inventory) => (
        <CardInventory key={inventory.mmid} inventory={inventory} />
      ))}
    </div>
  );
}
