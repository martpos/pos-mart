'use client';

import { useProductsByFolderStore } from '@/store';
import { useParams } from 'next/navigation';
import { columns } from './table-columns-product-standard';
import { DataTable } from './data-table-products-standard';

export function TableProductsStandard() {
  const {
    productsStandard,
    nextPageProductsStandard,
    paginationProductsStandard,
    prevPageProductsStandard,
    isLoadingProductsStandard,
  } = useProductsByFolderStore();
  const { folder_id }: { folder_id: string } = useParams();

  return (
    <div className="flex-col w-full flex gap-3 min-h-[600px]">
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-medium">Products Standard</h2>
        <p className="text-sm text-muted-foreground">Manage your products</p>
      </div>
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
    </div>
  );
}
