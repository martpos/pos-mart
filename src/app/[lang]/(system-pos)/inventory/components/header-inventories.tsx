'use client';

import { Button, InputSearch, Render, TypographyH2 } from '@/components';
import { useSearchInventory } from '@/contexts';
import { useInventories } from '@/hooks';
import { documentTitleString } from '@/utilities';
import { Loader, RotateCw } from 'lucide-react';
import { useDocumentTitle } from 'usehooks-ts';
import { ModalCreateInventory } from './modal-create-inventory';

export function HeaderInventories() {
  const { inventories, isRefreshingInventories, refreshInventories } = useInventories();
  useDocumentTitle(documentTitleString([{ text: 'Inventories' }]));
  const { searchInventory, setSearchValueInventory, clearSearchInventory, isSearchInventory } = useSearchInventory();

  return (
    <div className={`flex flex-col z-10 py-3 gap-3 bg-background w-full sticky top-0`}>
      <div className={`flex gap-1 items-center`}>
        <TypographyH2>Inventories</TypographyH2>
        <span className={`text-base transition-all`}>
          {inventories?.docs?.length ?? 0}/{inventories?.totalDocs ?? 0}
        </span>
      </div>
      <div className="flex w-full gap-2 items-center">
        <ModalCreateInventory />
        <InputSearch
          onSubmit={searchInventory}
          onChange={(search) => setSearchValueInventory(search)}
          clear={clearSearchInventory}
          name="searchInventory"
          placeholder="Search an inventory"
          isSearch={isSearchInventory}
        />
        <Button
          onClick={refreshInventories}
          variant="secondary"
          className="border flex gap-1 max-sm:px-[10px] items-center"
        >
          <Render
            condition={isRefreshingInventories}
            failed={<RotateCw className={`icon ${isRefreshingInventories ? 'animate-spin' : ''}`} />}
          >
            <Loader className="icon animate-spin" />
          </Render>
          <span className="max-sm:hidden">Refresh</span>
        </Button>
      </div>
    </div>
  );
}
