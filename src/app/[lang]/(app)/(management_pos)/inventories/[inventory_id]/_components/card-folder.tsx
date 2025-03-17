'use client';

import { Folder } from '@/models/services';
import { useFolderStore } from '@/store';
import { useFolderProductsStandardStore } from '@/store/products-standard';
import { FolderIcon } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export function CardFolder({ folder }: { folder: Folder }) {
  const { inventory_id, lang }: { inventory_id: string; lang: string; folder_id: string } =
    useParams();
  const { setFolder, last_folder_id } = useFolderStore();
  const { resetFolderProductsStandard } = useFolderProductsStandardStore();

  return (
    <Link
      onClick={() => {
        if (last_folder_id !== folder.mmid) {
          resetFolderProductsStandard();
        }
        setFolder(folder);
      }}
      scroll={false}
      href={`/${lang}/inventories/${inventory_id}/${folder.mmid}`}
      className="flex transition-all cursor-pointer bg-card border-b last:border-b-0 group px-3 p-2 w-full text-ellipsis justify-between items-center"
    >
      <div className="flex relative gap-2 items-center">
        <FolderIcon className="w-6 h-6 fill-folder-background stroke-folder-border !stroke-[1px]" />
        <span className="font-medium m-o text-sm">{folder.name}</span>
      </div>
    </Link>
  );
}
