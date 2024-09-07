import React from 'react';
import { LogoMart } from '../logo-mart';
import { DropdownUser } from './dropdown-user';

export function HeaderAccount() {
  return (
    <header className="bg-card flex flex-col w-full justify-between z-50 sticky top-0 items-center px-4 md:px-[24px]">
      <div className="w-full px-1 pt-3 pb-1 flex justify-between">
        <LogoMart size={35} />
        <DropdownUser />
      </div>
    </header>
  );
}
