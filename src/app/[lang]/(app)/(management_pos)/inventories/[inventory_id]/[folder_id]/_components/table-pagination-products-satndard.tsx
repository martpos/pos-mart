'use client';

import { Button } from '@/components/ui/button';
import { useFolderProductsStandardStore } from '@/store/products-standard';
import { useParams } from 'next/navigation';

export function TablePaginationProductsStandard() {
  const { nextPageProductsStandard, paginationFolderProductsStandard, prevPageProductsStandard } =
    useFolderProductsStandardStore();
  const { folder_id }: { folder_id: string } = useParams();

  return (
    <div className="flex items-center justify-end space-x-2">
      <div className="flex-1 text-sm text-muted-foreground">
        Page {paginationFolderProductsStandard?.current_page || 1} of{' '}
        {paginationFolderProductsStandard?.total_page || 1}
      </div>
      <div className="space-x-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => prevPageProductsStandard(folder_id)}
          disabled={!paginationFolderProductsStandard?.canPrevPage}
        >
          Previous
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => nextPageProductsStandard(folder_id)}
          disabled={!paginationFolderProductsStandard?.canNextPage}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
