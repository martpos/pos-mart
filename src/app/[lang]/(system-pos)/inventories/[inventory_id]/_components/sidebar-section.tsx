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
