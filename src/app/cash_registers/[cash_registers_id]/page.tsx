/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import * as React from "react";
import { Check, ChevronsUpDown, Trash, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ActionPanel, ActionPanelSkeleton } from "@/components/ActionPanel";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  useCashRegisters,
  useGetACashRegisters,
} from "@/hooks/use-cashRegisters";
import { useInventory } from "@/hooks";
import { TypeInventory } from "@/types";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";

interface Value {
  value: string | undefined;
  name: string;
}

export default function Page() {
  const { cashRegister, RefreshCashRegister } = useGetACashRegisters();
  const { AssignInventories, RemoveInventories } = useCashRegisters();
  const [inventories, setInventories] = React.useState<
    TypeInventory[] | undefined
  >();
  const { SearchInventories } = useInventory();
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState<Value | undefined>();

  const handleAssignInventories = async () => {
    if (value?.value === undefined) return;
    toast.promise(
      AssignInventories(cashRegister?.box?.id!, [
        { inventory_id: value?.value, name: value?.name },
      ]),
      {
        loading: "Assigning",
        success(data) {
          RefreshCashRegister();
          setValue(undefined);
          return data.message;
        },
        error: "Error assigning",
      }
    );
  };

  const handleRemoveInventories = async (id: string) => {
    toast.promise(
      RemoveInventories(cashRegister?.box?.id!, [{ inventory_id: id }]),
      {
        loading: "Removed",
        success(data) {
          RefreshCashRegister();
          return data.message;
        },
        error: "Error assigning",
      }
    );
  };

  if (cashRegister === undefined) {
    return (
      <div>
        <ActionPanelSkeleton />
        <Skeleton className="h-[400px] mx-3" />
        <Skeleton className="h-[200px] mx-3 mt-3" />
      </div>
    );
  }

  return (
    <div>
      <ActionPanel
        title={cashRegister?.box?.name}
        description={`Code ${cashRegister?.box?.code}`}
        keaworks={[{ text: "Cash Register Settings", variant: "default" }]}
        preferences={{
          viewKeaworks: true,
          buttonBack: {
            render: true,
            text: "Back",
            route: "/cash_registers",
          },
        }}
      />
      <div className="px-3 flex flex-col gap-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl tracking-tighter capitalize font-black">
              Assigned inventories
            </CardTitle>
            <CardDescription>
              Assign the necessary inventories to this cash register, to record
              sales from the added inventories
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-1">
              <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger
                  disabled={
                    inventories !== undefined && inventories!.length === 0
                  }
                  asChild
                >
                  <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className="w-full justify-between"
                  >
                    {value
                      ? inventories?.find(({ uuid }) => uuid === value.value)
                          ?.name
                      : "Search a inventory"}
                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="p-0">
                  <Command>
                    <CommandInput
                      onValueChange={async (e) => {
                        const inventories = await SearchInventories(
                          e === "" ? " " : e
                        );
                        setInventories(inventories);
                      }}
                      placeholder="Inventory Id"
                    />
                    {inventories?.length !== 0 && (
                      <CommandGroup>
                        {inventories?.map(({ _id, uuid, name }) => (
                          <CommandItem
                            key={_id}
                            value={uuid}
                            onSelect={(currentValue) => {
                              setValue(
                                currentValue === value?.value
                                  ? undefined
                                  : { name, value: currentValue }
                              );
                              setOpen(false);
                            }}
                          >
                            <Check
                              className={cn(
                                "mr-2 h-4 w-4",
                                value?.value === uuid
                                  ? "opacity-100"
                                  : "opacity-0"
                              )}
                            />
                            {name}
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    )}
                  </Command>
                </PopoverContent>
              </Popover>
              <div>
                <Button onClick={handleAssignInventories} variant="secondary">
                  Add
                </Button>
              </div>
            </div>
            {cashRegister?.box?.assigned_inventories?.length === 0 && (
              <span className="w-full flex items-end justify-center h-[40px] text-sm text-neutral-500">
                No inventories have been added
              </span>
            )}
            {cashRegister?.box?.assigned_inventories?.length !== 0 && (
              <div className="flex flex-col pt-3 gap-1">
                {cashRegister.box.assigned_inventories?.map(
                  ({ inventory_id, name }) => {
                    return (
                      <section
                        className="flex justify-between items-center border rounded-lg p-2"
                        key={inventory_id}
                      >
                        <div>
                          <span>{name}</span>
                          <p className="text-sm text-neutral-500">
                            ID {inventory_id}
                          </p>
                        </div>
                        <Button
                          onClick={() => {
                            handleRemoveInventories(inventory_id!);
                          }}
                          variant="ghost"
                          size="icon"
                        >
                          <Trash2 strokeWidth={1.5} className="text-red-500" />
                        </Button>
                      </section>
                    );
                  }
                )}
              </div>
            )}
          </CardContent>
        </Card>
        {/* <Card>
          <CardHeader>
            <CardTitle className="text-3xl tracking-tighter capitalize font-black">
              Sales
            </CardTitle>
            <CardDescription>
              history of all sales of this cash register
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="secondary">See history</Button>
          </CardContent>
        </Card> */}
      </div>
    </div>
  );
}
