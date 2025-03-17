'use client';

import { AdapterCashRegister } from '@/adapters';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { format } from 'date-fns';
import { ArrowRight, Boxes, Calendar, ListChecks } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export function CardCashRegister({ cash_register }: { cash_register: AdapterCashRegister }) {
  const { lang }: { lang: string } = useParams();

  return (
    <Card className="w-full flex flex-col">
      <CardHeader className="flex-grow-0">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg leading-5 font-bold line-clamp-2">
            {cash_register.name}
          </CardTitle>
          <Badge
            variant="outline"
            translate="no"
            className="font-mono  text-xs whitespace-nowrap ml-2"
          >
            ID: {cash_register.mmid.slice(0, 5)}...
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="grid gap-4">
          <div className="flex items-start space-x-2 text-sm">
            <Boxes className="h-4 w-4 mt-0.5 flex-shrink-0" />
            <span className="text-muted-foreground">
              Inventories Count {cash_register.inventories}
            </span>
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <Calendar className="h-4 w-4 flex-shrink-0" />
            <span className="text-muted-foreground">
              Created At {format(new Date(cash_register.created_at), "d 'de' MMMM 'de' yyyy")}
            </span>
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <ListChecks className="h-4 w-4 flex-shrink-0" />
            <span className="text-muted-foreground">
              Last Updated: {format(new Date(cash_register.updated_at), "d 'de' MMMM 'de' yyyy")}
            </span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="mt-auto">
        <Button asChild size="sm" className="w-full">
          <Link href={`/${lang}/cash-registers/${cash_register.mmid}`}>
            Enter POS
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
