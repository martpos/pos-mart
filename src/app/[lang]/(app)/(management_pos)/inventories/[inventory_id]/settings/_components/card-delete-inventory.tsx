'use client';

import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useDeleteInventoryStore, useInventoriesStore, useInventoryStore } from '@/store';
import { useParams, useRouter } from 'next/navigation';

export function CardDeleteInventory() {
  const { deleteInventory, isDeletingInventory } = useDeleteInventoryStore();
  const { deleteLocalInventory } = useInventoriesStore();
  const { setInventory } = useInventoryStore();
  const { inventory_id, lang }: { inventory_id: string; lang: string } = useParams();
  const { push } = useRouter();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg leading-5 line-clamp-2">Delete Inventory</CardTitle>
        <CardDescription>
          This action is irreversible, continue with caution. If you delete the inventory, the
          folders, products and assignments are permanently deleted.
        </CardDescription>
      </CardHeader>
      <CardFooter className="flex justify-between">
        <Button
          disabled={isDeletingInventory}
          onClick={() => {
            deleteInventory(inventory_id, () => {
              deleteLocalInventory(inventory_id);
              push(`/${lang}/inventories`);
              setInventory(undefined);
            });
          }}
          variant="destructive"
        >
          Delete
        </Button>
      </CardFooter>
    </Card>
  );
}
