'use client';

import { Button } from '@/components/ui/button';
import { useFolderProductsStandardStore } from '@/store/products-standard';
import { useParams } from 'next/navigation';
import { useQueryState } from 'nuqs';

export function TablePaginationProductsStandard() {
  const {
    nextPageProductsStandard,
    paginationFolderProductsStandard,
    prevPageProductsStandard,
    getFolderProductsStandard,
    dataFolderProductsStandard,
  } = useFolderProductsStandardStore();
  const { folder_id }: { folder_id: string } = useParams();
  const [page, setPage] = useQueryState('page');

  const nextPage = (paginationFolderProductsStandard?.current_page || 1) + 1;
  const prevPage = (paginationFolderProductsStandard?.current_page || 1) - 1;

  const pageNotFound = page || 1;

  return (
    <div className="flex items-center justify-end space-x-2">
      <div className="flex-1 text-sm text-muted-foreground">
        Page{' '}
        {paginationFolderProductsStandard?.current_page === 0
          ? pageNotFound
          : paginationFolderProductsStandard?.current_page}{' '}
        of {paginationFolderProductsStandard?.total_page || 1}
      </div>
      {dataFolderProductsStandard?.code === 404 ? (
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            getFolderProductsStandard(folder_id, {
              page: 1,
            });
            setPage('1');
          }}
        >
          Go Page 1
        </Button>
      ) : (
        <div className="space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              getFolderProductsStandard(folder_id, {
                page: 1,
              });
              setPage('1');
            }}
            disabled={paginationFolderProductsStandard?.current_page === 1}
          >
            Go Page 1
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              prevPageProductsStandard(folder_id);
              setPage(prevPage.toString());
            }}
            disabled={!paginationFolderProductsStandard?.canPrevPage}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              nextPageProductsStandard(folder_id);
              setPage(nextPage.toString());
            }}
            disabled={!paginationFolderProductsStandard?.canNextPage}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}
