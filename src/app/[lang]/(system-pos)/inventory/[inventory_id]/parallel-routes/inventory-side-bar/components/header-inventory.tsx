'use client';

import { TypographyH2, TypographyP, TypographySmall } from '@/components/typography';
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
          <ArrowLeft className="w-4 h-4 relative right-0 group-hover:right-1 transition-all" />
          <TypographySmall className="text-sm">Inventories</TypographySmall>
        </Link>
        <Link href={`/${lang}/inventory/${inventory_id}/settings`}>
          <Settings className="icon" />
        </Link>
      </div>
      <div className="flex flex-col w-full">
        <TypographyH2 className="break-words w-full">{inventory?.name}</TypographyH2>
        <TypographyP className="break-words w-full">{inventory?.description ?? 'No description'}</TypographyP>
      </div>
    </div>
  );
}
