'use client';

import { Folder } from '@/models/services';
import { FolderIcon } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export function CardFolder({ folder }: { folder: Folder }) {
  const { inventory_id, lang }: { inventory_id: string; lang: string } = useParams();

  return (
    <Link
      scroll={false}
      href={`/${lang}/inventories/${inventory_id}/${folder.mmid}`}
      className="flex transition-all cursor-pointer bg-card border-b last:border-b-0 group px-3 p-2 w-full text-ellipsis justify-between items-center"
    >
      <div className="flex relative gap-2 items-center">
        <FolderIcon className="w-6 h-6 fill-yellow-500/90 text-yellow-500 " />
        <span className="font-medium text-sm">{folder.name}</span>
      </div>
    </Link>
  );
}
