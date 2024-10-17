'use client';

import { Badge } from '@/components';
import { useCashRegisterStore } from '@/store';

export function ProductsHeader() {
  const { cashRegister } = useCashRegisterStore();

  if (!cashRegister) return null;

  return (
    <div>
      <h2 className="text-xl flex items-center gap-2">
        <span className="font-semibold">Products</span>{' '}
        <Badge className="font-medium" variant="secondary">
          {cashRegister.name}
        </Badge>
      </h2>
    </div>
  );
}
