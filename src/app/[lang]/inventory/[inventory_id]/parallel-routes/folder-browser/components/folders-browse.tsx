'use client';

import { Render } from '@/components';
import { useInventoryFolders } from '@/hooks';
import { Loader, SearchX } from 'lucide-react';
import { FoldersMap } from './folders-map-layout';
import { useLayoutFolder } from '../hooks';
import { useInventoryFoldersSearch } from '@/contexts';

export function FoldersBrowse() {
  const { foldersData, folders } = useInventoryFolders();
  const { layoutFolder } = useLayoutFolder();
  const { isInventoryFoldersSearching, inventoryFoldersResults } = useInventoryFoldersSearch();

  return (
    <>
      <Render condition={inventoryFoldersResults?.length === 0}>
        <div className="w-full px-5 h-[300px] flex items-center justify-center">
          <SearchX className="icon" />
          <span className="text-sm text-neutral-500">Without results</span>
        </div>
      </Render>
      <Render condition={isInventoryFoldersSearching}>
        <div className="w-full px-5 h-[300px] flex items-center justify-center">
          <Loader className="icon animate-spin" />
          <span className="text-sm text-neutral-500">Searching folders</span>
        </div>
      </Render>
      <Render
        condition={
          !isInventoryFoldersSearching && inventoryFoldersResults?.length !== 0 && foldersData?.folders.totalDocs === 0
        }
      >
        <div className="w-full px-5 h-[300px] flex items-center justify-center">
          <span className="text-sm text-neutral-500">No Folders</span>
        </div>
      </Render>
      <Render condition={!isInventoryFoldersSearching}>
        <FoldersMap layout={layoutFolder} folders={inventoryFoldersResults ?? folders} />
      </Render>
    </>
  );
}
