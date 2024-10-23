'use client';

import { Badge } from '@/components';
import { useCashRegisterStore } from '@/store';
import { usePOSInvoiceStore } from '../store/invoice-store';
import { FormatPrice } from '@/utilities';

export function ProductsHeader() {
  const { cashRegister } = useCashRegisterStore();
  const { total_money, total_items } = usePOSInvoiceStore();

  if (!cashRegister) return null;

  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-xl flex items-center gap-2">
        <span className="font-semibold">Scan Products</span>
        <Badge className="font-medium" variant="secondary">
          {cashRegister.name}
        </Badge>
      </h2>
      <div className="md:hidden text-sm flex flex-col">
        <span>
          Total Products:
          {total_items}
        </span>
        <span>
          Total:
          {FormatPrice(total_money)}
        </span>
      </div>
    </div>
  );
}
