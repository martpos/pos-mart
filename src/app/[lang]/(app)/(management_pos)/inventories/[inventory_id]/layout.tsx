import { TabsNav } from '@/components/tabs-nav';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import Link from 'next/link';

export default async function LayoutInventoryID({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string; inventory_id: string }>;
}) {
  const { lang, inventory_id } = await params;

  return (
    <div>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href={`/${lang}/inventories`}>All Inventories</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Name Inventory</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <header className="flex flex-col gap-5 justify-between w-full py-8 pb-5">
        <div>
          <h1>Name Inventory</h1>
          <p>Description inventory</p>
        </div>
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
      <section>{children}</section>
    </div>
  );
}
