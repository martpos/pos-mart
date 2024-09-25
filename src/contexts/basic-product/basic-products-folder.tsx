/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { useDataFetching, useFolder } from '@/hooks';
import { BasicProduct, PaginateResult } from '@/models';
import { getManyBasicProductsFromAnFolderService } from '@/services/basic-product';
import { ReactNode, createContext, useEffect } from 'react';

interface BasicProductsContextValues {
  basicProducts: PaginateResult<BasicProduct | null> | null;
  isLoadingBasicProducts: boolean;
  isRefreshingBasicProducts: boolean;
  fetchDataBasicProducts: () => Promise<void>;
  refreshDataBasicProducts: () => Promise<void>;
}

export const BasicProductsFolderContext = createContext<BasicProductsContextValues | null>(null);

export const BasicProductsFolderProvider = ({ children }: { children: ReactNode }) => {
  const { folder } = useFolder();

  const fetchBasicProducts = async () => {
    if (!folder?.uuid) return null;
    const data = await getManyBasicProductsFromAnFolderService(folder.uuid);
    return data.products;
  };

  // Solo necesitas usar `fetchBasicProducts` aquí, no `fetchData` ni `refreshData`.
  const { data, fetchData, isLoading, isRefreshing, refreshData } =
    useDataFetching<PaginateResult<BasicProduct | null> | null>(fetchBasicProducts);

  useEffect(() => {
    fetchData();
  }, [folder?.uuid]);

  return (
    <BasicProductsFolderContext.Provider
      value={{
        basicProducts: data,
        isLoadingBasicProducts: isLoading,
        isRefreshingBasicProducts: isRefreshing,
        fetchDataBasicProducts: fetchData,
        refreshDataBasicProducts: refreshData,
      }}
    >
      {children}
    </BasicProductsFolderContext.Provider>
  );
};
