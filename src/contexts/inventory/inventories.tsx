/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { GetInventoriesResponse, docsInventory } from '@/models';
import { getInventoriesService } from '@/services/pos/inventory/inventory.service';
import { usePathname } from 'next/navigation';
import { ReactNode, createContext, useEffect, useState } from 'react';
import { toast } from 'sonner';
import { useCounter } from 'usehooks-ts';
import { useDictionary } from '../dict/dictionary.context';

interface Values {
  inventories: docsInventory | undefined | null;
  inventoriesData: GetInventoriesResponse | undefined;
  loadingMoreInventories: boolean;
  isRefreshingInventories: boolean;
  hasMoreInventoriesToLoad: boolean;
  noInventoriesCreated: boolean;
  loadMoreInventories: () => void;
  refreshInventories: () => void;
}

export const InventoriesContext = createContext<Values | null>(null);

export const InventoriesProvider = ({ children }: { children: ReactNode }): JSX.Element => {
  const [inventories, setInventories] = useState<docsInventory | undefined | null>();
  const [inventoriesData, setInventoriesData] = useState<GetInventoriesResponse>();
  const [loadingMoreInventories, setLoadingMoreInventories] = useState(false);
  const [isRefreshingInventories, setIsRefreshingInventories] = useState(false);
  const [noInventoriesCreated, setNoInventoriesCreated] = useState(false);
  const [hasMoreInventoriesToLoad, setHasMoreInventoriesToLoad] = useState(true);

  const path = usePathname();
  const { lang } = useDictionary();
  const { increment: nextPage, count: page, reset: resetPage } = useCounter(2);

  const fetchInventories = async () => {
    setInventories(undefined);
    const inventoryData = await getInventoriesService();
    setInventories(inventoryData?.inventory);
    setInventoriesData(inventoryData);
    resetPage();
  };

  const refreshInventories = async () => {
    setIsRefreshingInventories(true);
    await fetchInventories();
    setIsRefreshingInventories(false);
    resetPage();
  };

  const loadMoreInventories = async () => {
    if (inventories === undefined) {
      toast.loading('Loading inventories, please wait...', {
        cancel: {
          label: 'Close',
          onClick: () => null,
        },
      });
      return;
    }
    setLoadingMoreInventories(true);
    nextPage();

    const inventoryData = (
      await getInventoriesService([
        { name: 'page', value: page },
        { name: 'limit', value: 20 },
      ])
    ).inventory!;
    if (page === inventoryData?.totalPages + 1) {
      setLoadingMoreInventories(false);
      toast.warning('There are no more inventories to show', {
        cancel: {
          label: 'Close',
          onClick: () => null,
        },
      });
      return;
    }
    const mergedInventories = inventories?.docs ? [...inventories?.docs, ...inventoryData?.docs!] : inventoryData?.docs;
    setInventories({ ...inventories!, docs: mergedInventories });
    setLoadingMoreInventories(false);
  };

  useEffect(() => {
    if (inventories !== undefined) {
      setNoInventoriesCreated(inventories?.totalDocs === 0);
      if (inventories?.docs?.length === inventories?.totalDocs) {
        setHasMoreInventoriesToLoad(false);
      }
    }
  }, [inventories]);

  useEffect(() => {
    if (path !== `/${lang}/auth/login` && path !== `/${lang}/auth/register`) {
      fetchInventories();
    }
  }, []);

  return (
    <InventoriesContext.Provider
      value={{
        inventories,
        inventoriesData,
        loadMoreInventories,
        loadingMoreInventories,
        isRefreshingInventories,
        refreshInventories,
        hasMoreInventoriesToLoad,
        noInventoriesCreated,
      }}
    >
      {children}
    </InventoriesContext.Provider>
  );
};
