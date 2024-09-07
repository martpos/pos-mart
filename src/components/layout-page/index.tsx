import { LogoMart, ScrollArea, ScrollBar } from '..';
import { DropdownUser } from './dropdown-user';
import { SlideTabs } from './taps';
import { ValidatePath } from './validate-path';

interface Props {
  children?: React.ReactNode;
}

export function LayoutPage({ children }: Props) {
  return (
    <ValidatePath invalid={children}>
      <div className="flex flex-col items-center h-screen overflow-hidden w-full">
        <header className="bg-card flex flex-col w-full justify-between z-50 sticky top-0 items-center px-4 md:px-[24px]">
          <div className="w-full px-1 pt-3 pb-1 flex justify-between">
            <LogoMart size={35} />
            <DropdownUser />
          </div>
        </header>
        <div className="w-full bg-card px-4 md:px-[24px] border-b">
          <ScrollArea className="w-full flex items-start">
            <SlideTabs />
            <ScrollBar className="opacity-0" orientation="horizontal" />
          </ScrollArea>
        </div>
        <main className="flex h-full overflow-scroll w-full gap-4 px-4 md:px-[24px]">{children}</main>
      </div>
    </ValidatePath>
  );
}
