import { Sidebar } from '@/components/sidebar';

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
    <div className="container flex flex-col w-full gap-7 mx-auto py-7 px-4 lg:px-24">
      <div className="flex max-md:flex-col gap-7 md:gap-12 w-full">
        <div className="w-full md:min-w-[150px] md:max-w-[240px]">
          <Sidebar
            links={[
              {
                label: 'Folders',
                href: `/${lang}/inventories/${inventory_id}`,
                scroll_id: '#tap',
              },
              {
                label: 'Products',
                href: `/${lang}/inventories/${inventory_id}/products`,
                scroll_id: '#tap',
              },
              {
                label: 'Settings',
                href: `/${lang}/inventories/${inventory_id}/settings`,
                scroll_id: '#tap',
              },
            ]}
          />
        </div>
        <section id="tap" className="w-full overflow-x-auto scroll-mt-16">
          {children}
        </section>
      </div>
    </div>
  );
}
