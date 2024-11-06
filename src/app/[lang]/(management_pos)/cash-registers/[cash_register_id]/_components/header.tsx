'use client';

import { Badge, Button, Skeleton } from '@/components';
import { useACashRegisterStore } from '@/store/cash-registers';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export function Header() {
  const { cash_register_id, lang }: { lang: string; cash_register_id: string } = useParams();
  const { cashRegister } = useACashRegisterStore();

  return (
    <div className="flex flex-col gap-7 w-full h-full">
      <header className="border-b dark:border-muted/50 py-[55px]">
        <div className="container mx-auto px-4 lg:px-20">
          <div className="flex flex-col sm:flex-row items-start justify-between gap-6 sm:gap-10">
            <div className="flex flex-col gap-1 flex-grow w-full sm:w-auto">
              {!cashRegister?.name ? (
                <Skeleton className="h-9 w-[80%] max-w-[200px]"></Skeleton>
              ) : (
                <h1 className="text-3xl font-semibold tracking-tight">{cashRegister?.name}</h1>
              )}
              <Badge variant="destructive" className="w-fit">
                Status: Close
              </Badge>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Button size="lg" variant="outline" asChild>
                <Link href={`/${lang}/pos/${cash_register_id}`}>Go To POS</Link>
              </Button>
              <Button disabled={!cashRegister?.name} size="lg">
                Open Box
              </Button>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}
