import { Button, NavigationTabs } from '@/components';
import { Sidebar } from '@/components/sidebar';
import { DEFAULT_TAPS } from '@/data';
import { getAInventoryService } from '@/services';
import { ArrowLeft, PackageSearch } from 'lucide-react';
import Link from 'next/link';
import { Header, HeaderSkeleton } from './_components';

export function SidebarSection({
  children,
  inventory_id,
  lang,
}: {
  children: React.ReactNode;
  lang: string;
  inventory_id: string;
}) {
  return (
    <div className="container flex flex-col gap-7 mx-auto py-7 px-4 lg:px-24">
      <div className="flex max-md:flex-col gap-7 md:gap-12 w-full">
        <div className="w-full md:min-w-[150px] md:max-w-[240px]">
          <Sidebar
            links={[
              {
                label: 'Folders',
                href: `/${lang}/inventories/${inventory_id}`,
              },
              {
                label: 'Products',
                href: `/${lang}/inventories/${inventory_id}/products`,
              },
              {
                label: 'Settings',
                href: `/${lang}/inventories/${inventory_id}/settings`,
              },
            ]}
          />
        </div>
        <section className="w-full">{children}</section>
      </div>
    </div>
  );
}

export default async function LayoutInventoryID({
  children,
  params: { inventory_id, lang },
}: {
  children: React.ReactNode;
  params: { inventory_id: string; lang: string };
}) {
  const dataInventory = await getAInventoryService(inventory_id);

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
