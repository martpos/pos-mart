import { Button, NavigationTabs } from '@/components';
import { DEFAULT_TAPS } from '@/data';
import { ArrowLeft, PackageSearch } from 'lucide-react';
import Link from 'next/link';
import { Header, HeaderSkeleton, SidebarSection } from './_components';
import { getInventory, preloadInventory } from './_utils/get-inventory';
import { preloadFolders } from './_utils/get-folders';
import { Metadata } from 'next';

interface Props {
  children: React.ReactNode;
  params: { inventory_id: string; lang: string };
}

export const metadata: Metadata = {
  title: 'Inventory - Mart POS',
  description: 'Manage inventory',
};

// export async function generateMetadata({
//   params: { inventory_id },
// }: {
//   params: { inventory_id: string; lang: string };
// }) {
//   const dataInventory = await getInventory(inventory_id);

//   if (dataInventory === undefined) {
//     return {
//       title: 'Inventory - Mart POS',
//     };
//   }

//   if (dataInventory && dataInventory.code !== 200) {
//     return {
//       title: '404 Inventory not found - Mart POS',
//     };
//   }

//   return {
//     title: dataInventory.inventory.name + ' - Mart POS',
//   };
// }

export default async function LayoutInventoryID({ children, params: { inventory_id, lang } }: Props) {
  preloadInventory(inventory_id);
  preloadFolders(inventory_id);
  const dataInventory = await getInventory(inventory_id);

  if (dataInventory === undefined) {
    return (
      <NavigationTabs tabs={DEFAULT_TAPS}>
        <HeaderSkeleton lang={lang} />
        <SidebarSection inventory_id={inventory_id} lang={lang}>
          {children}
        </SidebarSection>
      </NavigationTabs>
    );
  }

  if (dataInventory && dataInventory.code !== 200) {
    return (
      <NavigationTabs tabs={DEFAULT_TAPS}>
        <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground">
          <PackageSearch className="w-16 h-16 stroke-1 mb-4 text-muted-foreground" />
          <h1 className="text-4xl font-bold mb-2">404</h1>
          <h2 className="text-2xl font-semibold mb-4">Inventory Not Found</h2>
          <p className="text-lg text-center mb-8 max-w-md">
            {"We couldn't find the inventory you're looking for. It may have been moved or deleted."}
          </p>
          <Button className="flex gap-1" asChild>
            <Link href={`/${lang}/inventories`}>
              <ArrowLeft className="h-4 w-4" />
              View All Inventories
            </Link>
          </Button>
        </div>
      </NavigationTabs>
    );
  }

  return (
    <NavigationTabs tabs={DEFAULT_TAPS}>
      <Header dataInventory={dataInventory} lang={lang} uuid={inventory_id} />
      <SidebarSection inventory_id={inventory_id} lang={lang}>
        {children}
      </SidebarSection>
    </NavigationTabs>
  );
}
