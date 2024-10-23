'use client';

import { useProductsByFolderStore } from '@/store';
import { useParams } from 'next/navigation';
import { columns } from './table-columns-product-standard';
import { DataTable } from './data-table-products-standard';
import { useEffect } from 'react';

export function TableProductsStandard() {
  const {
    productsStandard,
    nextPageProductsStandard,
    paginationProductsStandard,
    prevPageProductsStandard,
    isLoadingProductsStandard,
    dataProductsStandard,
  } = useProductsByFolderStore();
  const { folder_id }: { folder_id: string } = useParams();
  useEffect(() => {
    console.log(dataProductsStandard);
  }, [dataProductsStandard]);

  return (
    <div className="flex-col w-full flex gap-3 min-h-[600px]">
      <div className="flex flex-col gap-1">
        <h3 className="font-sans text-base sm:text-lg sm:leading-6 leading-none klda font-semibold tracking-tight">
          Products Standard
        </h3>
        <p className="text-sm text-muted-foreground">Manage your products</p>
      </div>
      {dataProductsStandard?.code === 404 && (
        <div className="h-[200px] dark:border-muted/50 text-muted-foreground border rounded-md w-full text-sm dark:bg-card bg-accent items-center justify-center flex">
          No Products Created
        </div>
      )}
      {dataProductsStandard?.code === 200 && (
        <DataTable
          isLoadingData={isLoadingProductsStandard}
          columns={columns}
          data={productsStandard!}
          pagination={{
            currentPage: paginationProductsStandard?.current_page || 1,
            totalPages: paginationProductsStandard?.total_page || 1,
            canNextPage: paginationProductsStandard?.canNextPage || false,
            canPrevPage: paginationProductsStandard?.canPrevPage || false,
            nextPage: () => {
              nextPageProductsStandard(folder_id);
            },
            prevPage: () => {
              prevPageProductsStandard(folder_id);
            },
          }}
        />
      )}
    </div>
  );
}
