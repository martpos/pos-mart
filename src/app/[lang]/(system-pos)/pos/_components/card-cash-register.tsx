'use client';

import { Skeleton, TimeAgo } from '@/components';
import { useDictionary } from '@/contexts';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function CashRegisterIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      className="min-w-4 w-4 h-4 dark:fill-white fill-black"
    >
      <path d="M64 0C46.3 0 32 14.3 32 32l0 64c0 17.7 14.3 32 32 32l80 0 0 32-57 0c-31.6 0-58.5 23.1-63.3 54.4L1.1 364.1C.4 368.8 0 373.6 0 378.4L0 448c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-69.6c0-4.8-.4-9.6-1.1-14.4L488.2 214.4C483.5 183.1 456.6 160 425 160l-217 0 0-32 80 0c17.7 0 32-14.3 32-32l0-64c0-17.7-14.3-32-32-32L64 0zM96 48l160 0c8.8 0 16 7.2 16 16s-7.2 16-16 16L96 80c-8.8 0-16-7.2-16-16s7.2-16 16-16zM64 432c0-8.8 7.2-16 16-16l352 0c8.8 0 16 7.2 16 16s-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16zm48-168a24 24 0 1 1 0-48 24 24 0 1 1 0 48zm120-24a24 24 0 1 1 -48 0 24 24 0 1 1 48 0zM160 344a24 24 0 1 1 0-48 24 24 0 1 1 0 48zM328 240a24 24 0 1 1 -48 0 24 24 0 1 1 48 0zM256 344a24 24 0 1 1 0-48 24 24 0 1 1 0 48zM424 240a24 24 0 1 1 -48 0 24 24 0 1 1 48 0zM352 344a24 24 0 1 1 0-48 24 24 0 1 1 0 48z" />
    </svg>
  );
}

export function CashRegisterSkeleton() {
  return (
    <div className="flex rounded-md p-2 w-full justify-between h-[55px] items-center">
      <div className="flex gap-1 items-center">
        <Skeleton className="w-10 h-10 rounded-md" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-3 w-32" />
        </div>
      </div>
      <Skeleton className="h-4 w-20" />
    </div>
  );
}

interface Props {
  cash_register_id: string;
  name: string;
  inventories: number;
  created_at: string;
}

export function CardCashRegister({ inventories, created_at, name }: Props) {
  const { lang } = useDictionary();
  return (
    <Link
      href={`/${lang}/pos`}
      className="border group cursor-pointer dark:border-muted/50 w-full dark:bg-card bg-accent flex flex-col gap-3 p-4 rounded-md"
    >
      <div className="flex w-full items-center gap-1 overflow-hidden justify-between">
        <div className="flex gap-3 w-full items-center">
          <span className="w-10 h-10 min-w-10 flex items-center justify-center border dark:bg-accent bg-border dark:border-muted/50 rounded-md">
            <CashRegisterIcon />
          </span>
          <p className="whitespace-nowrap w-full text-ellipsis overflow-hidden">{name}</p>
          <span className="w-9 h-10 flex items-center justify-center">
            <ArrowRight className="w-4 h-4 relative left-0 transition-all md:group-hover:left-2 md:group-hover:text-blue-500 group-active:left-2 group-active:text-blue-500" />
          </span>
        </div>
      </div>
      <div className="text-sm flex flex-col">
        <ul className="grid gap-1">
          <li className="flex items-center justify-between">
            <span className="text-muted-foreground">Assigned inventories</span>
            <span>{inventories}</span>
          </li>
          <li className="flex items-center justify-between">
            <span className="text-muted-foreground">Created</span>
            <span>
              <TimeAgo dateString={created_at} /> ago
            </span>
          </li>
        </ul>
      </div>
      {/* <Button className="md:w-fit" asChild>
        <Link href={`/${lang}/pos`} className="flex gap-1 items-center">
          <ArrowRight className="w-4 h-4" />
          Enter
        </Link>
      </Button> */}
    </Link>
  );
}
