/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { useFolderProductsStandardStore } from '@/store/products-standard';
import { useParams } from 'next/navigation';
import { useEffect } from 'react';
import { columnsTableProductsStandard } from './colunms-table-products-standard';
import { DataTable } from './data-table-products-standard';
import { ProductStandardPagination } from '@/models/services';

export function TableProductsStandards() {
  const {
    getFolderProductsStandard,
    refreshFolderProductsStandard,
    paginationFolderProductsStandard,
  } = useFolderProductsStandardStore();
  const { folder_id }: { folder_id: string } = useParams();

  useEffect(() => {
    if (paginationFolderProductsStandard === undefined) {
      getFolderProductsStandard(folder_id);
    } else {
      refreshFolderProductsStandard(folder_id);
    }
  }, []);

  return (
    <DataTable<ProductStandardPagination, unknown>
      columns={columnsTableProductsStandard}
      data={paginationFolderProductsStandard?.docs || []}
    />
  );
}
