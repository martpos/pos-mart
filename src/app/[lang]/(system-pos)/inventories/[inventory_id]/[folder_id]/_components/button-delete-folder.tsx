'use client';

import { Button } from '@/components';
import { useDictionary } from '@/contexts';
import { deleteFolderService } from '@/services';
import { Trash } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

export function ButtonDeleteFolder({ inventory_id, folder_id }: { inventory_id: string; folder_id: string }) {
  const { lang } = useDictionary();
  const { push, refresh } = useRouter();

  const handleDelete = () => {
    toast.promise(deleteFolderService(folder_id), {
      loading: 'Deleting folder...',
      success(data) {
        push(`/${lang}/inventories/${inventory_id}`);
        refresh();
        return data.message;
      },
      error: 'Error deleting folder',
    });
  };

  const confirmDelete = () => {
    toast.custom(
      (t) => (
        <div className="p-5 z-50 relative rounded-lg gap-5 shadow-2xl border flex-col dark:border-muted dark:bg-card bg-accent flex items-end justify-between">
          <span className="w-full text-sm text-center">Are you sure you want to delete this folder?</span>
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
              Delete Folder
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
    <div
      onClick={confirmDelete}
      className="relative gap-1 cursor-pointer flex hover:bg-accent select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
    >
      <Trash className="w-4" />
      Delete Folder
    </div>
  );
}
