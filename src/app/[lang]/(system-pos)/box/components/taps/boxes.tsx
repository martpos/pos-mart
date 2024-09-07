'use client';

import { Button, InputSearch } from '@/components';
import { useBoxesStore } from '@/store/boxes/boxes-store';
import { Loader, Loader2, Plus } from 'lucide-react';
import { CardCashRegister } from '../card-cash-register';
import { ModalCreateBox } from '../modal-create-box';
import { useBoxStore } from '@/store';

export function Boxes() {
  const { boxes, dataBoxes, isLoadingBoxes } = useBoxesStore();
  const { isCreatingBox } = useBoxStore();

  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="flex gap-3 items-center">
        <InputSearch />
        <ModalCreateBox>
          <Button className="flex items-center gap-1">
            {isCreatingBox ? <Loader className="icon animate-spin" /> : <Plus className="icon" />}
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
        {isLoadingBoxes && (
          <div className="w-full text-muted-foreground gap-1 flex-col h-[400px] flex justify-center items-center">
            <Loader2 className="animate-spin w-4 h-4" />
          </div>
        )}
        {dataBoxes?.code === 404 && (
          <div className="w-full text-muted-foreground gap-1 flex-col h-[400px] flex justify-center items-center">
            <p className="text-sm">{dataBoxes.message}</p>
          </div>
        )}
      </div>
    </div>
  );
}
