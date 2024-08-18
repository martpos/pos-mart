'use client';

import { Button, H3 } from '@/components';
import { useACashRegister } from '@/contexts/cash-registers/a-cash-register';
import { formatDateToMonthDayYear } from '@/utilities';
import { Loader2 } from 'lucide-react';

export function Box() {
  const { aCashRegister } = useACashRegister();

  return aCashRegister ? (
    <section className="flex flex-col gap-5 w-full">
      <div className="w-full flex justify-between items-center">
        <H3 className="w-full border-b border-muted">Information</H3>
      </div>
      <div className="items-top flex flex-col gap-4">
        <div className="grid gap-1.5 leading-none">
          <label
            translate="no"
            htmlFor="inventory"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            ID
          </label>
          <p className="text-sm text-muted-foreground">{aCashRegister.uuid}</p>
        </div>
        <div className="grid gap-1.5 leading-none">
          <label
            htmlFor="inventory"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Name
          </label>
          <p className="text-sm text-muted-foreground">{aCashRegister.name}</p>
        </div>
        <div className="grid gap-1.5 leading-none">
          <label
            htmlFor="inventory"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Total Products Sold
          </label>
          <p className="text-sm text-muted-foreground">{aCashRegister.total_products_sold}</p>
        </div>
        <div className="grid gap-1.5 leading-none">
          <label
            htmlFor="inventory"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Money Generated
          </label>
          <p className="text-sm text-muted-foreground">${aCashRegister.money_generated}</p>
        </div>
        <div className="grid gap-1.5 leading-none">
          <label
            htmlFor="inventory"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Assigned inventories
          </label>
          <p className="text-sm text-muted-foreground capitalize">{aCashRegister.inventories.length}</p>
        </div>
        <div className="grid gap-1.5 leading-none">
          <label
            htmlFor="inventory"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Create Date
          </label>
          <p className="text-sm text-muted-foreground capitalize">
            {formatDateToMonthDayYear(aCashRegister.createdAt)}
          </p>
        </div>
        <Button size="sm" className="w-fit">
          Enter
        </Button>
      </div>
    </section>
  ) : (
    <div className="w-full text-muted-foreground gap-1 flex-col h-[400px] flex justify-center items-center">
      <Loader2 className="animate-spin w-4 h-4" />
    </div>
  );
}
