/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { TabsNav } from '@/components/tabs-nav';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Skeleton } from '@/components/ui/skeleton';
import { useInventoriesStore, useInventoryStore } from '@/store';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect } from 'react';

export function Header() {
  const { lang, inventory_id }: { lang: string; inventory_id: string } = useParams();
  const { inventory, getInventory, isLoadingInventory, refreshInventory } = useInventoryStore();
  const { updateLocalInventory } = useInventoriesStore();

  useEffect(() => {
    if (inventory === undefined) {
      getInventory(inventory_id);
    } else {
      refreshInventory(inventory_id, (res) => {
        if (res.data) {
          updateLocalInventory(res.data.document, inventory_id);
        }
      });
    }
  }, [inventory_id]);

  return (
    <header className="flex flex-col gap-5 justify-between w-full py-8 pb-5">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href={`/${lang}/inventories`}>All Inventories</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            {isLoadingInventory ? (
              <Skeleton className="w-28 h-4" />
            ) : (
              <BreadcrumbPage>{inventory?.name || 'Inventory'}</BreadcrumbPage>
            )}
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      {isLoadingInventory ? (
        <div className="flex flex-col justify-center gap-2">
          <Skeleton className="max-w-44 h1" />
          <Skeleton className="max-w-28 p" />
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          <h1>{inventory?.name || 'Inventory'}</h1>
          <p className="h-[0.875rem]">{inventory?.description || 'No Description'}</p>
        </div>
      )}
      <nav>
        <TabsNav
          tabs={[
            {
              name: 'Folders',
              href: `/inventories/${inventory_id}`,
            },
            {
              name: 'Settings',
              href: `/inventories/${inventory_id}/settings`,
            },
          ]}
        />
      </nav>
    </header>
  );
}
