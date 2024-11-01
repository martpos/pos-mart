import { Badge, Button, NavigationTabs } from '@/components';
import { DEFAULT_TAPS } from '@/data';
import Link from 'next/link';
import { SidebarSection } from './_components';

interface Props {
  params: { lang: string; cash_register_id: string };
  children: React.ReactNode;
}

export default function LayoutCashRegisterID({
  params: { lang, cash_register_id },
  children,
}: Props) {
  return (
    <NavigationTabs tabs={DEFAULT_TAPS}>
      <div className="flex flex-col gap-7 w-full h-full">
        <header className="border-b dark:border-muted/50 py-[55px]">
          <div className="container mx-auto px-4 lg:px-20">
            <div className="flex flex-col sm:flex-row items-start justify-between gap-6 sm:gap-10">
              <div className="flex flex-col gap-1 flex-grow w-full sm:w-auto">
                <h1 className="text-3xl font-semibold tracking-tight">Box 1</h1>
                <Badge variant="destructive" className="w-fit">
                  Status: Close
                </Badge>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <Button size="lg" variant="outline" asChild>
                  <Link href={`/${lang}/pos/${cash_register_id}`}>Go To POS</Link>
                </Button>
                <Button size="lg">Open Box</Button>
              </div>
            </div>
          </div>
        </header>
      </div>
      <SidebarSection cash_register_id={cash_register_id} lang={lang}>
        {children}
      </SidebarSection>
    </NavigationTabs>
  );
}
