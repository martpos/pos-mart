'use client';

import { useProductsByFolderStore } from '@/store';

export function CardsMetris() {
  const { paginationProductsStandard } = useProductsByFolderStore();

  return (
    <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
      <div className="dark:bg-card w-full bg-accent border dark:border-muted/50 rounded-md p-4 flex flex-col items-center justify-center gap-2">
        <h3 className="text-base md:text-xl  font-medium md:font-semibold">
          {paginationProductsStandard?.total_items || 0}
        </h3>
        <p className="text-muted-foreground text-sm">Standard Products</p>
      </div>
      <div className="dark:bg-card w-full bg-accent border dark:border-muted/50 rounded-md p-4 flex flex-col items-center justify-center gap-2">
        <h3 className="text-base md:text-xl  font-medium md:font-semibold">0</h3>
        <p className="text-muted-foreground text-sm">Unit Box Products</p>
      </div>
      <div className="dark:bg-card w-full bg-accent border dark:border-muted/50 rounded-md p-4 flex flex-col items-center justify-center gap-2">
        <h3 className="text-base md:text-xl  font-medium md:font-semibold">0</h3>
        <p className="text-muted-foreground text-sm">Bulk Products</p>
      </div>
      <div className="dark:bg-card w-full bg-accent border dark:border-muted/50 rounded-md p-4 flex flex-col items-center justify-center gap-2">
        <h3 className="text-base md:text-xl  font-medium md:font-semibold">0</h3>
        <p className="text-muted-foreground text-sm">Total Products</p>
      </div>
    </div>
  );
}
