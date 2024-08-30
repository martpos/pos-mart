import { LogoMart } from '..';
import { DropdownUser } from './dropdown-user';
import { SideBar } from './side-bar';
import { ValidatePath } from './validate-path';

interface Props {
  children?: React.ReactNode;
}

const buttons_bar = [
  { name: 'Sell', href: 'sell' },
  { name: 'Dashboard', href: 'dashboard' },
  { name: 'Inventories', href: 'inventory' },
  { name: 'Cash Register', href: 'box?tap=' },
];

export function LayoutPage({ children }: Props) {
  return (
    <ValidatePath invalid={children}>
      <div className="flex flex-col items-center h-screen overflow-hidden w-full">
        <header className="flex max-w-[1800px] w-full justify-between bg-card/50 z-50 sticky top-0 items-center min-h-16 border-b px-4 lg:px-20">
          <LogoMart />
          <SideBar buttons={buttons_bar} />
          <DropdownUser />
        </header>
        <main className="flex max-w-[1800px] h-full overflow-scroll w-full gap-4 px-4 lg:px-20">{children}</main>
      </div>
    </ValidatePath>
  );
}
