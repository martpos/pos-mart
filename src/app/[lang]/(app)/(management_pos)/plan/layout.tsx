import { TabsNav } from '@/components/tabs-nav';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

export default function LayoutPlan({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <header className="flex flex-col gap-5 justify-between w-full py-8 pb-5">
        <div className="flex max-md:flex-col gap-5 justify-between w-full">
          <div>
            <h1>Plan</h1>
            <p>Your current plan and usage</p>
          </div>
        </div>
        <ScrollArea enableHorizontalDrag>
          <nav className="w-full">
            <TabsNav
              tabs={[
                {
                  name: 'Billing',
                  href: `/plan`,
                },
                {
                  name: 'Usage',
                  href: '/plan/usage',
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
