import { Dictionary } from '@/models';
import { ValidatePath } from '.';
import { DropdownUser, SideBar } from '..';
import { Logo } from './logo';

interface Props {
  children?: React.ReactNode;
  lang: string;
  dict: Dictionary;
}

export function LayoutPage({ children, lang }: Props) {
  const buttons_bar = [
    { name: 'Sell', href: 'sell' },
    { name: 'Dashboard', href: 'dashboard' },
    { name: 'Inventories', href: 'inventory' },
    { name: 'Cash Register', href: 'box?tap=' },
  ];

  return (
    <ValidatePath invalid={children} lang={lang}>
      <div className="flex flex-col items-center h-screen overflow-hidden w-full">
        <header className="flex max-w-[1800px] w-full justify-between bg-card/50 z-50 sticky top-0 items-center min-h-16 border-b px-4 lg:px-20">
          <Logo />
          <SideBar buttons={buttons_bar} />
          <DropdownUser />
        </header>
        <main className="flex max-w-[1800px] h-full overflow-scroll w-full gap-4 px-4 lg:px-20">{children}</main>
      </div>
    </ValidatePath>
  );
}
