import { getInventoryFoldersService } from '@/services';
import { CardFolder, FolderSkeleton } from './card-folder';
import clsx from 'clsx';

export async function ListFolders({ inventory_id }: { inventory_id: string }) {
  const folders = await getInventoryFoldersService(inventory_id);

  if (!folders) {
    return [0, 1, 2, 3].map((k) => {
      return <FolderSkeleton key={k} />;
    });
  }

  if (folders && folders.folders.docs?.length === 0) {
    return (
      <div className="h-[200px] text-muted-foreground border rounded-md w-full text-sm dark:bg-card bg-accent items-center justify-center flex">
        Without folders
      </div>
    );
  }

  return (
    <div className="flex flex-col rounded-md border overflow-hidden">
      {folders?.folders.docs?.map(({ uuid, name, createdAt }, i, array) => {
        return (
          <CardFolder
            className={clsx('', {
              'border-b': i !== array.length - 1,
            })}
            key={uuid}
            uuid={uuid}
            name={name}
            createdAt={createdAt}
          />
        );
      })}
    </div>
  );
}
