'use client';

import { useBoxesStore } from '@/store';
import { CardCashRegister } from './card-cash-register';

export function ListCashRegisters() {
  const { boxes } = useBoxesStore();

  return (
    <div className="grid w-full gap-5 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
      {boxes?.map(({ uuid, name, inventories, createdAt }) => {
        return (
          <CardCashRegister
            key={uuid}
            cash_register_id={uuid}
            name={name}
            inventories={inventories.length}
            created_at={createdAt}
          />
        );
      })}
    </div>
  );
}
