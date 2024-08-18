'use client';

import { ScrollArea, ScrollBar } from '@/components';
import { clsx } from 'clsx';
import Link from 'next/link';
import { useParams, usePathname } from 'next/navigation';

interface Button {
  name: string;
  href?: string;
}

interface Props {
  buttons: Button[];
  className?: string;
}

export function SideBar({ buttons, className }: Props) {
  const { lang } = useParams();
  const path = usePathname();

  return (
    <ScrollArea className="w-full flex items-start">
      <nav className={clsx('flex items-start w-full', className)}>
        {buttons.map(({ name, href }) => {
          const router = `/${lang}/${href ?? ''}`;
          return (
            <Link
              key={name}
              href={router}
              className={clsx(
                'whitespace-nowrap p-3 text-start focus:outline-none active:border-none hover:text-current hover:dark:text-current focus-visible:text-current cursor-pointer text-sm transition-colors',
                {
                  'text-current dark:text-current': router === path,
                  'text-neutral-500 dark:text-neutral-400': router !== path,
                },
              )}
            >
              {name}
            </Link>
          );
        })}
      </nav>
      <ScrollBar className="opacity-0" orientation="horizontal" />
    </ScrollArea>
  );
}
