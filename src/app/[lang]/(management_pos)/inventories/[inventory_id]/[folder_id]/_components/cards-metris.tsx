'use client';

import { useProductsByFolderStore } from '@/store';

export function CardsMetris() {
  const { paginationProductsStandard } = useProductsByFolderStore();

  return (
    <div className="grid grid-cols-1 rounded-md dark:bg-card bg-accent overflow-hidden xl:grid-cols-4 max-xl:divide-y xl:divide-x border dark:border-muted/80">
      <div className="space-y-1.5 shadow-none rounded-none p-4 w-full flex flex-col gap-2">
        <h3 className="text-base md:text-xl font-medium md:font-semibold">
          {paginationProductsStandard?.total_items || 0}
        </h3>
        <p className="text-muted-foreground text-sm">Standard Products</p>
      </div>
      <div className="space-y-1.5 shadow-none rounded-none p-4 w-full flex flex-col gap-2">
        <h3 className="text-base md:text-xl font-medium md:font-semibold">0</h3>
        <p className="text-muted-foreground text-sm">Unit Box Products</p>
      </div>
      <div className="space-y-1.5 shadow-none rounded-none p-4 w-full flex flex-col gap-2">
        <h3 className="text-base md:text-xl font-medium md:font-semibold">0</h3>
        <p className="text-muted-foreground text-sm">Bulk Products</p>
      </div>
      <div className="space-y-1.5 shadow-none rounded-none p-4 w-full flex flex-col gap-2">
        <h3 className="text-base md:text-xl font-medium md:font-semibold">0</h3>
        <p className="text-muted-foreground text-sm">Total Products</p>
      </div>
    </div>
  );
}
