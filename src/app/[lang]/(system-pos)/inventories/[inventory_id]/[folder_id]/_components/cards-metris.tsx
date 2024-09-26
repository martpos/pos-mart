'use client';

import { useProductsByFolderStore } from '@/store';

export function CardsMetris() {
  const { paginationProductsStandard } = useProductsByFolderStore();

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      <div className="dark:bg-card bg-accent border dark:border-muted/50 rounded-lg p-4 flex flex-col items-center justify-center gap-2">
        <h3 className="text-xl font-bold">{paginationProductsStandard?.total_items || 0}</h3>
        <p className="text-muted-foreground text-sm">Standard Products</p>
      </div>
      <div className="dark:bg-card bg-accent border dark:border-muted/50 rounded-lg p-4 flex flex-col items-center justify-center gap-2">
        <h3 className="text-xl font-bold">0</h3>
        <p className="text-muted-foreground text-sm">Unit Box Products</p>
      </div>
      <div className="dark:bg-card bg-accent border dark:border-muted/50 rounded-lg p-4 flex flex-col items-center justify-center gap-2">
        <h3 className="text-xl font-bold">0</h3>
        <p className="text-muted-foreground text-sm">Bulk Products</p>
      </div>
      <div className="dark:bg-card bg-accent border dark:border-muted/50 rounded-lg p-4 flex flex-col items-center justify-center gap-2">
        <h3 className="text-xl font-bold">0</h3>
        <p className="text-muted-foreground text-sm">Total Products</p>
      </div>
    </div>
  );
}
