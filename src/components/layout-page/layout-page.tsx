import { Dictionary } from '@/models';
import { DropdownUser, LogoMart, SideBar } from '..';
import { ValidatePath } from '.';

interface Props {
  children?: React.ReactNode;
  lang: string;
  dict: Dictionary;
}

export function LayoutPage({ children, lang }: Props) {
  const buttons_bar = [
    { name: 'Check in', href: 'check_in' },
    { name: 'Inventories', href: 'inventory' },
    { name: 'Cash Registers', href: 'box' },
    { name: 'Account', href: 'account' },
  ];

  return (
    <ValidatePath invalid={children} lang={lang}>
      <div className="flex flex-col items-center h-screen overflow-hidden w-full">
        <header className="flex max-w-[1800px] w-full justify-between bg-background z-50 sticky top-0 items-center min-h-16 border-b px-4 lg:px-20">
          <LogoMart />
          <SideBar buttons={buttons_bar} />
          <DropdownUser />
        </header>
        <main className="flex max-w-[1800px] h-full overflow-scroll w-full bg-[#fff] dark:bg-[#000] gap-4 px-4 lg:px-20">
          {children}
        </main>
      </div>
    </ValidatePath>
  );
}
