'use client';

import { TypographyH1 } from '@/components';
import { useDictionary } from '@/contexts';
import { useInventory } from '@/hooks';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export function HeaderSettings() {
  const { lang } = useDictionary();
  const { inventory } = useInventory();

  return (
    <header className="py-5 z-10 bg-background sticky top-0 h-fit md:max-w-[300px] w-full">
      <Link
        className="flex gap-0 text-neutral-500 hover:text-current justify-start transition-all group w-fit items-center"
        href={`/${lang}/inventory/${inventory?.uuid}`}
      >
        <ArrowLeft className="icon relative right-0 group-hover:right-1 transition-all" />
        <span className="text-sm">Back</span>
      </Link>
      <TypographyH1 className="break-words max-w-[1000px] w-full text-wrap">Settings Inventory</TypographyH1>
      <p className="text-neutral-500 w-full max-w-[800px]">
        Any action taken here will be reflected in the <span className="font-semibold">{inventory?.name}</span>{' '}
        inventory
      </p>
    </header>
  );
}
