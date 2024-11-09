'use client';

import { TimeAgo } from '@/components/time-ago';
import { Folder } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

interface Folder {
  name: string;
  created_at: string;
  mmid: string;
}

export function CardFolder({ folder: { name, created_at, mmid } }: { folder: Folder }) {
  const { inventory_id, lang }: { inventory_id: string; lang: string } = useParams();

  return (
    <Link
      scroll={false}
      href={`/${lang}/inventories/${inventory_id}/${mmid}`}
      className="flex transition-all hover:bg-accent rounded-md cursor-pointer bg-card group px-3 p-2 w-full overflow-hidden text-ellipsis justify-between h-[55px] items-center"
    >
      <div className="flex relative gap-2 items-center">
        <Folder className="w-9 h-9 stroke-1 fill-yellow-500/90 text-yellow-500 " />
        <div className="text-sm flex flex-col">
          <span className="font-medium">{name}</span>
          <span className="text-muted-foreground text-xs whitespace-nowrap text-ellipsis w-full overflow-hidden">
            Created <TimeAgo dateString={created_at} /> ago
          </span>
        </div>
      </div>
    </Link>
  );
}
