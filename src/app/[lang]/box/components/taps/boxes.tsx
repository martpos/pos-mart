"use client"

import { Button, InputSearch } from '@/components';
import { ModalCreateBox } from '../modal-create-box';
import { Loader2, Plus } from 'lucide-react';
import { CardCashRegister } from '../card-cash-register';
import { useCashRegisters } from '@/contexts/cash-registers/cash-registers';

export function Boxes() {
  const { boxes, dataBoxex } = useCashRegisters();

  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="flex gap-3 items-center">
        <InputSearch />
        <ModalCreateBox>
          <Button className="flex items-center gap-1">
            <Plus className="icon" />
            <span>New Box</span>
          </Button>
        </ModalCreateBox>
      </div>
      <div className="flex flex-wrap gap-3 w-full">
        {boxes?.map(({ uuid, updatedAt, inventories, name }) => {
          return (
            <CardCashRegister
              id={uuid}
              inventories={inventories.length}
              title={name}
              last_updated={updatedAt}
              key={uuid}
            />
          );
        })}
        {dataBoxex === undefined && (
          <div className="w-full text-muted-foreground gap-1 flex-col h-[400px] flex justify-center items-center">
            <Loader2 className="animate-spin w-4 h-4" />
          </div>
        )}
        {dataBoxex?.code === 404 && (
          <div className="w-full text-muted-foreground gap-1 flex-col h-[400px] flex justify-center items-center">
            <p className="text-sm">{dataBoxex.message}</p>
          </div>
        )}
      </div>
    </div>
  );
}
