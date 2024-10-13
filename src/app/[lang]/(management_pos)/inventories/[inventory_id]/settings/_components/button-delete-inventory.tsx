'use client';

import { Button } from '@/components';
import { useDictionary } from '@/contexts';
import { deleteInventoryService } from '@/services';
import { useInventoriesStore } from '@/store';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

export function ButtonDeleteInventory({ inventory_id }: { inventory_id: string }) {
  const { lang } = useDictionary();
  const { push } = useRouter();
  const { refreshInventories } = useInventoriesStore();

  const handleDelete = () => {
    toast.promise(deleteInventoryService(inventory_id), {
      loading: 'Deleting inventory...',
      success(data) {
        refreshInventories();
        push(`/${lang}/inventories`);
        return data.message;
      },
      error: 'Error deleting inventory',
    });
  };

  const confirmDelete = () => {
    toast.custom(
      (t) => (
        <div className="p-5 rounded-lg gap-5 border flex-col dark:border-muted dark:bg-card bg-accent flex items-end justify-between">
          <span className="w-full text-sm text-center">Are you sure you want to delete this inventory?</span>
          <div className="flex w-full gap-3 space-x-2">
            <Button className="w-full" size="sm" variant="outline" onClick={() => toast.dismiss(t)}>
              Cancel
            </Button>
            <Button
              className="w-full"
              size="sm"
              variant="destructive"
              onClick={() => {
                toast.dismiss(t);
                handleDelete();
              }}
            >
              Delete Inventory
            </Button>
          </div>
        </div>
      ),
      {
        duration: 60000,
        position: 'bottom-center',
      },
    );
  };

  return (
    <Button onClick={confirmDelete} variant="destructive">
      Permanently Delete
    </Button>
  );
}
