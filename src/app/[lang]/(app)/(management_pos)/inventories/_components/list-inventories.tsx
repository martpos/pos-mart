/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { useInventoriesStore } from '@/store';
import { useEffect, useState } from 'react';
import { CardInventory } from './card-inventory';
import { useSearchParams } from 'next/navigation';
import { Inventory } from '@/models/services';
import { CardInventorySkeleton } from './card-inventory-skeleton';
import { useTranslation } from 'react-i18next';

export function ListInventories() {
  const { isLoadingInventories, getInventories, paginationInventories } = useInventoriesStore();
  const searchParams = useSearchParams();
  const search = searchParams.get('search');
  const [filteredInventories, setFilteredInventories] = useState<Inventory[] | undefined>(
    undefined,
  );
  const { t } = useTranslation();

  useEffect(() => {
    if (!paginationInventories) {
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
        setFilteredInventories([]);
      }
    } else if (paginationInventories) {
      setFilteredInventories(paginationInventories.docs);
    }
  }, [search, paginationInventories]);

  if (!paginationInventories || isLoadingInventories || filteredInventories === undefined) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => {
          return <CardInventorySkeleton key={i} />;
        })}
      </div>
    );
  }

  if (search && !filteredInventories.length) {
    return (
      <div className="w-full h-[300px] flex items-center justify-center border rounded-md bg-card text-sm text-muted-foreground">
        {t('inventories.search-no-maching')}
      </div>
    );
  }

  if (paginationInventories.total_items === 0) {
    return (
      <div className="w-full h-[300px] flex items-center justify-center border rounded-md bg-card text-sm text-muted-foreground">
        {t('inventories.search-no-found')}
      </div>
    );
  }

  if (paginationInventories.docs.length === 0) {
    return (
      <div className="w-full h-[300px] flex items-center justify-center border rounded-md bg-card text-sm text-muted-foreground">
        {t('inventories.search-no-more')}
      </div>
    );
  }

  const sortedInventories = [...filteredInventories].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {sortedInventories.map((inventory) => (
        <CardInventory key={inventory.mmid} inventory={inventory} />
      ))}
    </div>
  );
}
