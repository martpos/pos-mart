import clsx from 'clsx';
import { getFolders } from '../_utils/get-folders';
import { CardFolder, FolderSkeleton } from './card-folder';

export async function ListFolders({ inventory_id, lang }: { inventory_id: string; lang: string }) {
  const folders = await getFolders(inventory_id);

  if (!folders) {
    return [0, 1, 2, 3].map((k) => {
      return <FolderSkeleton key={k} />;
    });
  }

  if (folders && folders.folders.docs?.length === 0) {
    return (
      <div className="h-[200px] text-muted-foreground border dark:border-muted/50 border-muted rounded-md w-full text-sm dark:bg-card bg-accent items-center justify-center flex">
        Without folders
      </div>
    );
  }

  return (
    <div className="flex flex-col rounded-md border dark:border-muted/50 border-muted overflow-hidden">
      {folders?.folders.docs?.map(({ uuid, name, createdAt }, i, array) => {
        return (
          <CardFolder
            className={clsx('', {
              'border-b dark:border-muted/50 border-muted': i !== array.length - 1,
            })}
            key={uuid}
            uuid={uuid}
            name={name}
            lang={lang}
            inventory_id={inventory_id}
            createdAt={createdAt}
          />
        );
      })}
    </div>
  );
}
