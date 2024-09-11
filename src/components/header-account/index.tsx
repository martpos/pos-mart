'use client';

import dynamic from 'next/dynamic';
import { DropdownUser } from './dropdown-user';
import { Skeleton } from '../ui';

const LOGO = dynamic(
  async () => {
    const { LogoMart } = await import('../logo-mart');
    return LogoMart;
  },
  {
    ssr: false,
    loading: () => <Skeleton className="w-[35px] h-[35px] rounded-full" />,
  },
);

export function HeaderAccount() {
  return (
    <header className="dark:bg-card bg-background flex flex-col w-full justify-between z-50 items-center px-4 md:px-[24px]">
      <div className="w-full px-1 pt-3 pb-1 flex justify-between">
        <LOGO size={35} />
        <DropdownUser />
      </div>
    </header>
  );
}
