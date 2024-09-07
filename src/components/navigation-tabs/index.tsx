import { ScrollArea, ScrollBar } from '..';
import { SlideTabs, Tab } from './taps';

interface Props {
  children?: React.ReactNode;
  tabs: Tab[];
}

export function NavigationTabs({ children, tabs }: Props) {
  return (
    <>
      <div className="w-full bg-card px-4 md:px-[24px] border-b">
        <ScrollArea className="w-full flex items-start">
          <SlideTabs tabs={tabs} />
          <ScrollBar className="opacity-0" orientation="horizontal" />
        </ScrollArea>
      </div>
      <main className="flex h-full overflow-scroll w-full gap-4 px-4 md:px-[24px]">{children}</main>
    </>
  );
}
