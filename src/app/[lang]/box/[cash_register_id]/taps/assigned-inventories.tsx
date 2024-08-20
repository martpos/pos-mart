/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { Button, InputSearch, Render } from '@/components';
import { useInventories } from '@/hooks';
import { inventory } from '@/models';
import {
  AssignedInventoryCashRegisterService,
  DeleteAssignedInventoryCashRegisterService,
  getMultipleInventories,
} from '@/services';
import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export function AssignedInventories({ aCashRegister }: { aCashRegister: any }) {
  const [refreshAssinedInventories, setRefreshAssinedInventories] = useState(false);
  const [inventoriesAssing, setInventoriesAssing] = useState<Pick<inventory, 'uuid' | 'name'>[] | null | undefined>();
  const { inventories } = useInventories();
  const { refresh } = useRouter();
  const assignInventories: string[] = aCashRegister.inventories.length !== 0 ? aCashRegister.inventories : [''];

  useEffect(() => {
    async function get() {
      const data = await getMultipleInventories(assignInventories);
      setInventoriesAssing(data.inventory);
    }
    get();
  }, [assignInventories]);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-3 items-center">
        <InputSearch placeholder="Filter assigned inventories" />
      </div>
      <div className="flex flex-col gap-3">
        <Render
          failed={
            <div className="w-full text-muted-foreground gap-1 flex-col h-[400px] flex justify-center items-center">
              <Loader2 className="animate-spin w-4 h-4" />
            </div>
          }
          condition={inventories?.docs !== undefined && inventoriesAssing !== undefined}
        >
          {inventoriesAssing?.map(({ uuid, name }) => {
            return (
              <div key={uuid} className="flex items-center gap-3 justify-between p-3 bg-secondary rounded-lg">
                <div className="flex flex-col">
                  <p className="font-bold">{name}</p>
                  <span className="text-xs text-muted-foreground">{uuid}</span>
                </div>
                <Button
                  onClick={async () => {
                    await DeleteAssignedInventoryCashRegisterService(aCashRegister.uuid, uuid);
                    refresh();
                    setRefreshAssinedInventories(!refreshAssinedInventories);
                  }}
                  variant="destructive"
                  size="sm"
                >
                  Remove
                </Button>
              </div>
            );
          })}
          {inventories?.docs
            ?.filter(({ uuid }) => !inventoriesAssing?.some((v) => v.uuid === uuid))
            .map(({ uuid, name }) => (
              <div key={uuid} className="flex items-center gap-3 justify-between p-3 bg-secondary rounded-lg">
                <div className="flex flex-col">
                  <p className="font-bold">{name}</p>
                  <span className="text-xs text-muted-foreground">{uuid}</span>
                </div>
                <Button
                  onClick={async () => {
                    await AssignedInventoryCashRegisterService(aCashRegister.uuid, uuid);
                    refresh();
                    setRefreshAssinedInventories(!refreshAssinedInventories);
                  }}
                  size="sm"
                >
                  Add
                </Button>
              </div>
            ))}
        </Render>
      </div>
    </div>
  );
}
