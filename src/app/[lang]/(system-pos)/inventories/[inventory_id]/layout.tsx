import { NavigationTabs } from '@/components';
import { Sidebar } from '@/components/sidebar';
import { Suspense } from 'react';
import { Header, HeaderSkeleton } from './_components';

export default function LayoutInventoryID({
  children,
  params: { inventory_id, lang },
}: {
  children: React.ReactNode;
  params: { inventory_id: string; lang: string };
}) {
  const tabs = [
    { name: 'POS', href: '/pos' },
    { name: 'Dashboard', href: '/dashboard' },
    { name: 'Inventories', href: '/inventories' },
    { name: 'Cash Registers', href: '/box' },
    { name: 'My business', href: '/box' },
  ];

  return (
    <NavigationTabs tabs={tabs}>
      <Suspense fallback={<HeaderSkeleton />}>
        <Header lang={lang} uuid={inventory_id} />
      </Suspense>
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
    </NavigationTabs>
  );
}
