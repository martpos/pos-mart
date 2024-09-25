import { Suspense } from 'react';
import { CardDeleteInventory, CardEditInventory, CardEditInventorySkeleton } from './_components';

export default async function PageSettingsInventory({
  params: { inventory_id },
}: {
  params: { inventory_id: string };
}) {
  return (
    <div className="flex-col w-full flex gap-7">
      <div className="flex flex-col gap-1">
        <h2 className="text-2xl font-medium">Settings</h2>
        <p className="text-sm">Edit and configure this inventory</p>
      </div>
      <Suspense fallback={<CardEditInventorySkeleton />}>
        <CardEditInventory inventory_id={inventory_id} />
      </Suspense>
      <CardDeleteInventory inventory_id={inventory_id} />
    </div>
  );
}
