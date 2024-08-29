/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { Button, DialogForm, H3, InputSearch, Render } from '@/components';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useDictionary } from '@/contexts';
import { useInventories, useInventoryActions } from '@/hooks';
import { inventory } from '@/models';
import {
  AssignedInventoryCashRegisterService,
  DeleteAssignedInventoryCashRegisterService,
  getMultipleInventories,
} from '@/services';
import clsx from 'clsx';
import { Loader2, MoreVertical } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export function AssignedInventories({ aCashRegister }: { aCashRegister: any }) {
  const [inventoriesAssing, setInventoriesAssing] = useState<Pick<inventory, 'uuid' | 'name'>[] | null | undefined>(
    undefined,
  );
  const { inventories, refreshInventories } = useInventories();
  const { createInventory } = useInventoryActions();
  const { refresh } = useRouter();
  let assignInventories: string[] = aCashRegister?.inventories;
  const { lang } = useDictionary();

  const hasMoreInventoriesToAssign = inventories?.docs?.filter(
    ({ uuid }) => !inventoriesAssing?.some((v) => v.uuid === uuid),
  ).length;

  const hasAssignedInventories = inventoriesAssing?.length;

  useEffect(() => {
    async function get() {
      const data = await getMultipleInventories(assignInventories);
      setInventoriesAssing(data.inventory);
    }
    get();
  }, [aCashRegister, assignInventories]);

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
          {inventories?.docs?.length === 0 && inventoriesAssing?.length === 0 && (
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
          <Render condition={inventories?.docs?.length !== 0 || inventoriesAssing?.length !== 0}>
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <H3 className="text-muted-foreground text-lg">Assigned Inventories</H3>

                {inventoriesAssing
                  ?.sort((a, b) => {
                    if (a.name === null) return -1;
                    if (b.name === null) return 1;
                    return a.name.localeCompare(b.name);
                  })
                  .map(({ uuid, name }) => {
                    return (
                      <div
                        key={uuid}
                        className={clsx('flex items-center gap-3 justify-between p-3 bg-secondary rounded-lg', {
                          'border border-red-500 text-red-500': name === null,
                        })}
                      >
                        <div className="flex flex-col">
                          <p className="font-bold">{name ?? 'Inventory not found'}</p>
                          <span className="text-xs text-muted-foreground">
                            <Render condition={name === null}>
                              The assigned inventory <strong>{uuid}</strong> was deleted. Please remove this assignment.
                            </Render>
                            <Render condition={name !== null}>{uuid}</Render>
                          </span>
                        </div>
                        <Render condition={name !== null}>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button size="icon" variant="secondary">
                                <MoreVertical />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem asChild>
                                <Link href={`/${lang}/inventory/${uuid}`}>Manage Inventory</Link>
                              </DropdownMenuItem>
                              <DropdownMenuItem asChild>
                                <Link href={`/${lang}/inventory/${uuid}/settings`}>Configurations Inventory</Link>
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem
                                onClick={async () => {
                                  await DeleteAssignedInventoryCashRegisterService(aCashRegister?.uuid, uuid);
                                  const data = await getMultipleInventories(assignInventories);
                                  setInventoriesAssing(data.inventory);
                                  refresh();
                                }}
                              >
                                Remove Assignment
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </Render>
                        <Render condition={name === null}>
                          <Button
                            onClick={async () => {
                              await DeleteAssignedInventoryCashRegisterService(aCashRegister?.uuid, uuid);
                              const data = await getMultipleInventories(assignInventories);
                              setInventoriesAssing(data.inventory);
                              refresh();
                            }}
                            variant="destructive"
                            size="sm"
                          >
                            Remove
                          </Button>
                        </Render>
                      </div>
                    );
                  })}
                {hasAssignedInventories === undefined ||
                  (hasAssignedInventories === 0 && (
                    <div className="w-full text-muted-foreground gap-1 flex-col h-[300px] flex justify-center items-center">
                      <p className="text-sm">There are no inventories assigned</p>
                    </div>
                  ))}
              </div>
              <div className="flex flex-col gap-2">
                <H3 className="text-muted-foreground text-lg">Inventories</H3>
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
                        Assign
                      </Button>
                    </div>
                  ))}
                {hasMoreInventoriesToAssign === undefined ||
                  (hasMoreInventoriesToAssign === 0 && (
                    <div className="w-full text-muted-foreground gap-1 flex-col h-[300px] flex justify-center items-center">
                      <p className="text-sm">There are no more inventories to assign</p>
                    </div>
                  ))}
              </div>
            </div>
          </Render>
        </Render>
      </div>
    </div>
  );
}
