/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { useFolder } from '@/hooks';
import { BasicProduct, GetManyBasicProductsResponse, PaginateResult } from '@/models';
import { getManyBasicProductsFromAnFolderService } from '@/services/basic-product';
import { ReactNode, createContext, useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';

interface BasicProductsContextValues {
  basicProducts: PaginateResult<BasicProduct | null> | null;
  basicProductsData: GetManyBasicProductsResponse | null;
  isLoadingBasicProducts: boolean;
  refreshBasicProducts(): void;
}

export const BasicProductsFolderContext = createContext<BasicProductsContextValues | null>(null);

export const BasicProductsFolderProvider = ({ children }: { children: ReactNode }) => {
  const [basicProducts, setBasicProducts] = useState<PaginateResult<BasicProduct | null> | null>(null);
  const [basicProductsData, setBasicProductsData] = useState<GetManyBasicProductsResponse | null>(null);
  const [isRefreshNeeded, setIsRefreshNeeded] = useState(false);
  const [isLoadingBasicProducts, setIsLoadingBasicProducts] = useState(false);
  const { folder } = useFolder();

  const fetchBasicProductsFromFolder = useCallback(async () => {
    if (!folder?.uuid) {
      setBasicProducts(null);
      setBasicProductsData(null);
      return;
    }

    try {
      setIsLoadingBasicProducts(true);
      const data = await getManyBasicProductsFromAnFolderService(folder.uuid);
      setBasicProducts(data.products);
      setBasicProductsData(data);
    } catch (error) {
      toast.error('Error fetching basic products');
      setBasicProducts(null);
      setBasicProductsData(null);
    } finally {
      setIsLoadingBasicProducts(false);
    }
  }, [folder?.uuid]);

  const refreshBasicProducts = useCallback(() => {
    setIsRefreshNeeded((prevState) => !prevState);
  }, []);

  useEffect(() => {
    fetchBasicProductsFromFolder();
  }, [fetchBasicProductsFromFolder, isRefreshNeeded]);

  return (
    <BasicProductsFolderContext.Provider
      value={{
        basicProducts,
        basicProductsData,
        isLoadingBasicProducts,
        refreshBasicProducts,
      }}
    >
      {children}
    </BasicProductsFolderContext.Provider>
  );
};
