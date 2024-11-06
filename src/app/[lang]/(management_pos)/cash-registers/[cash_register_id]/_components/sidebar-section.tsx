import { Sidebar } from '@/components/sidebar';

export function SidebarSection({
  children,
  lang,
  cash_register_id,
}: {
  children: React.ReactNode;
  lang: string;
  cash_register_id: string;
}) {
  return (
    <div className="container flex flex-col w-full gap-7 mx-auto py-7 px-4 lg:px-20">
      <div className="flex max-md:flex-col gap-7 md:gap-12 w-full">
        <div className="w-full md:min-w-[150px] md:max-w-[240px]">
          <Sidebar
            links={[
              {
                label: 'General',
                href: `/${lang}/cash-registers/${cash_register_id}`,
              },
              {
                label: 'Cash Closings',
                href: `/${lang}/cash-registers/${cash_register_id}/cash-closings`,
              },
              {
                label: 'Assigned Inventories',
                href: `/${lang}/cash-registers/${cash_register_id}/assigned-inventories`,
              },
              {
                label: 'Sales History',
                href: `/${lang}/cash-registers/${cash_register_id}/sales-history`,
              },
            ]}
          />
        </div>
        <section id="tap" className="w-full overflow-x-auto scroll-mt-20">
          {children}
        </section>
      </div>
    </div>
  );
}
