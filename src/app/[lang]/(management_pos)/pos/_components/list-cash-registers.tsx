'use client';

import { useBoxesStore } from '@/store';
import { CardCashRegister } from './card-cash-register';
import { Loader2 } from 'lucide-react';

export function ListCashRegisters() {
  const { boxes, isLoadingBoxes } = useBoxesStore();

  if (isLoadingBoxes) {
    return (
      <div className="w-full text-muted-foreground gap-1 flex-col h-[400px] flex justify-center items-center">
        <Loader2 className="animate-spin w-4 h-4" />
      </div>
    );
  }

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
