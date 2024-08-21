/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { Button, DialogForm, InputSearch, Render } from '@/components';
import { useInventories, useInventoryActions } from '@/hooks';
import { inventory } from '@/models';
import {
  AssignedInventoryCashRegisterService,
  DeleteAssignedInventoryCashRegisterService,
  getMultipleInventories,
} from '@/services';
import { Loader2, TriangleAlert } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export function AssignedInventories({ aCashRegister }: { aCashRegister: any }) {
  const [refreshAssinedInventories, setRefreshAssinedInventories] = useState(false);
  const [inventoriesAssing, setInventoriesAssing] = useState<Pick<inventory, 'uuid' | 'name'>[] | null | undefined>(
    undefined,
  );
  const { inventories, refreshInventories } = useInventories();
  const { createInventory } = useInventoryActions();
  const { refresh } = useRouter();
  let assignInventories: string[] = aCashRegister.inventories;

  useEffect(() => {
    async function get() {
      const data = await getMultipleInventories(assignInventories);
      setInventoriesAssing(data.inventory);
    }
    get();
  }, [aCashRegister, assignInventories, refreshAssinedInventories]);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-3 items-center">
        <InputSearch placeholder="Filter assigned inventories" />
      </div>
      <div className="flex flex-col gap-2">
        <Render
          failed={
            <div className="w-full text-muted-foreground gap-1 flex-col h-[400px] flex justify-center items-center">
              <Loader2 className="animate-spin w-4 h-4" />
            </div>
          }
          condition={inventories?.docs !== undefined && inventoriesAssing !== undefined}
        >
          {inventories?.docs?.length === 0 && (
            <div className="w-full text-muted-foreground gap-3 flex-col h-[500px] flex justify-center items-center">
              <p className="text-sm max-w-[600px] text-center">
                You do not have any inventory created. To assign an inventory to this cash register, you must first
                create an inventory.
              </p>
              <DialogForm
                dialog={{
                  trigger: (
                    <Button className="border" variant="secondary" size="sm">
                      Create Inventory
                    </Button>
                  ),
                  title: 'New Inventory',
                  buttons: {
                    closed: 'Cancel',
                    success: 'Create',
                  },
                }}
                form={{
                  inputs: [
                    {
                      label: 'Name',
                      placeholder: 'Enter name inventory',
                      register: 'name',
                      options: {
                        required: {
                          value: true,
                          message: 'Name is required',
                        },
                        maxLength: {
                          value: 25,
                          message: `The maximum character is 25`,
                        },
                        pattern: {
                          value: /^(?!\s*$).+/,
                          message: 'The string must not be all whitespace.',
                        },
                      },
                    },
                  ],
                  async handleSubmit(data) {
                    await createInventory(
                      {
                        name: data.name,
                        description: '',
                      },
                      () => {
                        refreshInventories();
                      },
                    );
                  },
                }}
              />
            </div>
          )}

          {assignInventories
            ?.filter((i) => !inventoriesAssing?.some((v) => v.uuid === i))
            .map((i) => (
              <div
                key={i}
                className="flex border border-red-500 items-center gap-4 justify-between p-4 bg-gray-100 rounded-lg shadow-sm"
              >
                <div className="flex items-center gap-4">
                  <span className="w-[40px] h-[40px] rounded-md flex items-center justify-center">
                    <TriangleAlert className="w-5 h-5 text-red-500" />
                  </span>
                  <div className="flex flex-col">
                    <p className="font-semibold text-red-700">Inventory Not Found</p>
                    <span className="text-xs text-gray-500">{i}</span>
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={async () => {
                    await DeleteAssignedInventoryCashRegisterService(aCashRegister.uuid, i);
                    setRefreshAssinedInventories(!refreshAssinedInventories);
                    refresh();
                  }}
                >
                  Remove Assignment
                </Button>
              </div>
            ))}

          {inventoriesAssing?.map(({ uuid, name }) => {
            return (
              <div key={uuid} className="flex items-center gap-3 justify-between p-3 bg-secondary rounded-lg">
                <div className="flex flex-col">
                  <p className="font-bold">{name ?? "Inventory not found"}</p>
                  <span className="text-xs text-muted-foreground">{uuid}</span>
                </div>
                <Button
                  onClick={async () => {
                    await DeleteAssignedInventoryCashRegisterService(aCashRegister.uuid, uuid);
                    const data = await getMultipleInventories(assignInventories);
                    setInventoriesAssing(data.inventory);
                    refresh();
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
                    const data = await getMultipleInventories(assignInventories);
                    setInventoriesAssing(data.inventory);
                    refresh();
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
