'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useDictionary } from '@/contexts';
import { formatDateToMonthDayYear } from '@/utilities';
import Link from 'next/link';

interface Card {
  title: string;
  id: string;
  inventories: number;
  last_updated: string;
}

export function CardCashRegister({ title, id, inventories, last_updated }: Card) {
  const { lang } = useDictionary();

  return (
    <Card className="overflow-hidden xl:w-[49.3%]  max-xl:w-full rounded-md shadow-none">
      <CardHeader className="flex justify-between items-center px-6 flex-row bg-muted">
        <div className="grid gap-0.5">
          <CardTitle className="text-xl whitespace-nowrap text-ellipsis overflow-hidden w-full">{title}</CardTitle>
          <span className="text-xs font-light whitespace-nowrap text-ellipsis overflow-hidden w-full text-muted-foreground">
            {id}
          </span>
        </div>
      </CardHeader>
      <CardContent className="p-6 text-sm font-light">
        <ul className="grid gap-3">
          <li className="flex items-center justify-between">
            <span className="text-muted-foreground">Assigned inventories</span>
            <span>{inventories}</span>
          </li>
          <li className="flex items-center justify-between">
            <span className="text-muted-foreground">Last updated</span>
            <time dateTime={last_updated}>{formatDateToMonthDayYear(last_updated)}</time>
          </li>
        </ul>
      </CardContent>
      <CardFooter className="flex justify-between max-lg:flex-col w-full gap-3 items-center px-6 py-3">
        <Button size="sm" variant="secondary" className="w-full">
          Enter
        </Button>
        <Button asChild size="sm" className="w-full">
          <Link
            href={{
              pathname: `/${lang}/box/${id}`,
              query: {
                tap: '',
              },
            }}
          >
            Manage Box
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
