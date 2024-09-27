/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { useProductsByFolderStore } from '@/store';
import { useParams } from 'next/navigation';
import { useEffect } from 'react';

export function InitialStoreProductsByFolder({ children }: { children?: React.ReactNode }) {
  const { dataProductsStandard, getProductsStandard, resetProductsStandardState } = useProductsByFolderStore();
  const { folder_id }: { folder_id: string } = useParams();

  useEffect(() => {
    resetProductsStandardState();
  }, []);

  useEffect(() => {
    if (dataProductsStandard === undefined) {
      getProductsStandard(folder_id);
    }
  }, [dataProductsStandard, folder_id, getProductsStandard]);

  return children;
}
