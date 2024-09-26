'use client';

import { useProductsByFolderStore } from '@/store';
import { columns } from './columns';
import { DataTable } from './data-table';
import { useParams } from 'next/navigation';
import { TableSkeleton } from '../table-skeleton';

export function TableProductsStandard() {
  const {
    productsStandard,
    nextPageProductsStandard,
    paginationProductsStandard,
    prevPageProductsStandard,
    isLoadingProductsStandard,
  } = useProductsByFolderStore();
  const { folder_id }: { folder_id: string } = useParams();

  if (isLoadingProductsStandard) {
    return <TableSkeleton />;
  }

  return (
    <div className="">
      {productsStandard && (
        <DataTable
          columns={columns}
          data={productsStandard}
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
