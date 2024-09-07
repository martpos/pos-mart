import { LogoMart } from '..';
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
        <header className="bg-card flex flex-col w-full justify-between z-50 sticky top-0 items-center border-b px-[24px]">
          <div className="w-full px-1 pt-3 pb-1 flex justify-between">
            <LogoMart size={35} />
            <DropdownUser />
          </div>
          <div className="w-full">
            <SlideTabs />
          </div>
        </header>
        <main className="flex h-full overflow-scroll w-full gap-4 px-[24px]">{children}</main>
      </div>
    </ValidatePath>
  );
}
