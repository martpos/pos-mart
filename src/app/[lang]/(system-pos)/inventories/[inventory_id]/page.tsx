import { InputSearch } from '@/components';
import { Suspense } from 'react';
import { ButtonCreateFolder, FolderSkeleton, ListFolders } from './_components';

export default function PageInventoryId({
  params: { inventory_id, lang },
}: {
  params: { inventory_id: string; lang: string };
}) {
  return (
    <div className="flex-col w-full flex gap-7">
      <div className="flex flex-col gap-1">
        <h2 className="text-2xl font-medium">Folders</h2>
        <p className="text-sm">All folders created in this inventory</p>
      </div>
      <div className="w-full flex-col flex gap-5">
        <div className="w-full flex gap-3">
          <InputSearch />
          <ButtonCreateFolder inventory_id={inventory_id} />
        </div>
        <Suspense
          fallback={[0, 1, 2, 3].map((k) => {
            return <FolderSkeleton key={k} />;
          })}
        >
          <ListFolders lang={lang} inventory_id={inventory_id} />
        </Suspense>
      </div>
    </div>
  );
}
