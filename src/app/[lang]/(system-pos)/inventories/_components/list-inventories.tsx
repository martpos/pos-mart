'use client';

import { useInventories } from '@/hooks';
import { CardInventory } from './card-inventory';

export function ListInventories() {
  const { inventories } = useInventories();
  return (
    <div className="flex flex-wrap gap-6">
      {inventories &&
        inventories.docs?.map(({ uuid, name, createdAt }) => {
          return <CardInventory key={uuid} name={name} uuid={uuid} createdAt={createdAt} />;
        })}
    </div>
  );
}
