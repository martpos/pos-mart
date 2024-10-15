'use client';

import clsx from 'clsx';
import { ChevronLeft } from 'lucide-react';
import { HTMLAttributes } from 'react';
import { LogoMart } from '../logo-mart';
import { Button } from '../ui';
import { DropdownUser } from './dropdown-user';
import Link from 'next/link';
import { useDictionary } from '@/contexts';

interface Props extends HTMLAttributes<HTMLElement> {
  button_manage_system?: boolean;
}
export function HeaderAccount({ className, children, button_manage_system = false }: Props) {
  const { lang } = useDictionary();
  return (
    <header
      className={clsx(
        'dark:bg-card bg-accent flex flex-col w-full justify-between z-50 items-center px-4 md:px-[24px]',
        className,
      )}
    >
      <div className="w-full px-1 py-3 pb-1 flex justify-between">
        <div className="flex items-center gap-1">
          <LogoMart size={35} />
          {children}
        </div>
        <div className="flex items-center gap-2">
          {button_manage_system && (
            <Button asChild variant="ghost" className="flex pl-2 gap-1 text-muted-foreground">
              <Link href={`/${lang}/pos`}>
                <ChevronLeft className="w-4 h-4 stroke-2" />
                <span className="max-[300px]:hidden">Manage system</span>
              </Link>
            </Button>
          )}
          <DropdownUser />
        </div>
      </div>
    </header>
  );
}
