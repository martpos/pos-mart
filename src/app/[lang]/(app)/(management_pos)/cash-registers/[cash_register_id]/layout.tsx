import { TabsNav } from '@/components/tabs-nav';
import { Badge } from '@/components/ui/badge';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import Link from 'next/link';

export default async function LayoutCashRegisterID({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string; cash_register_id: string }>;
}) {
  const { lang, cash_register_id } = await params;

  return (
    <div>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href={`/${lang}/cash-registers`}>All Cash Registers</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator className="max-sm:hidden" />
          <BreadcrumbItem className="max-sm:hidden">
            <BreadcrumbPage>Name Cash Register</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <header className="flex flex-col gap-5 justify-between w-full py-8 pb-5">
        <div className="flex max-md:flex-col gap-5 justify-between w-full">
          <div>
            <h1>Cash Register</h1>
            <Badge variant="destructive">Status Closure: Close</Badge>
          </div>
          <div className="flex gap-5 max-md:flex-col items-center">
            <Button className="w-full md:w-fit" variant="outline">
              Enter POS
            </Button>
            <Button className="w-full md:w-fit">Open Cash Register</Button>
          </div>
        </div>
        <ScrollArea enableHorizontalDrag>
          <nav className="w-full">
            <TabsNav
              tabs={[
                {
                  name: 'General',
                  href: `/cash-registers/${cash_register_id}`,
                },
                {
                  name: 'Cash Closings',
                  href: `/cash-registers/${cash_register_id}/cash-closings`,
                },
                {
                  name: 'Assigned Inventories',
                  href: `/cash-registers/${cash_register_id}/assigned-inventories`,
                },
                {
                  name: 'Sales History',
                  href: `/cash-registers/${cash_register_id}/sales-history`,
                },
              ]}
            />
          </nav>
          <ScrollBar className="h-0" orientation="horizontal" />
        </ScrollArea>
      </header>
      <section>{children}</section>
    </div>
  );
}
