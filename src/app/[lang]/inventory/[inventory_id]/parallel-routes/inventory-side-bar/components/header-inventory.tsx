'use client';

import { useInventory } from '@/hooks';
import { ArrowLeft, Settings } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export function HeaderInventory() {
  const { inventory } = useInventory();
  const { lang }: { lang: string } = useParams();
  const { inventory_id }: { inventory_id: string } = useParams();

  return (
    <div className="flex flex-col w-full items-start">
      <div className="flex w-full justify-between items-center">
        <Link
          className="flex gap-0 text-neutral-500 hover:text-current justify-start transition-all group w-fit items-center"
          href={`/${lang}/inventory`}
        >
          <ArrowLeft className="icon relative right-0 group-hover:right-1 transition-all" />
          <span className="text-sm">Inventories</span>
        </Link>
        <Link href={`/${lang}/inventory/${inventory_id}/settings`}>
          <Settings className="icon" />
        </Link>
      </div>
      <div className="flex flex-col w-full">
        <h1 className="break-words w-full">{inventory?.name}</h1>
        <p className="text-sm break-words w-full text-neutral-500">{inventory?.description ?? 'No description'}</p>
      </div>
    </div>
  );
}
