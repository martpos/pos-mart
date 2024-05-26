'use client';

import { Render } from '@/components';
import { useInventoryFolders } from '@/hooks';
import { FolderCardList } from './folder-card-list';

export function RecentActivityInventory() {
  const { recentFolders, foldersData } = useInventoryFolders();

  return (
    <div className="flex flex-col gap-1 w-full">
      <span className="text-sm font-medium">Recent activity</span>
      <Render condition={foldersData?.folders.totalDocs === 0}>
        <span className="border rounded-md border-dashed flex items-center justify-center text-sm text-neutral-500 p-5">
          There is no recent activity
        </span>
      </Render>
      {recentFolders?.map((folder) => <FolderCardList key={folder.uuid} {...folder} />)}
    </div>
  );
}
