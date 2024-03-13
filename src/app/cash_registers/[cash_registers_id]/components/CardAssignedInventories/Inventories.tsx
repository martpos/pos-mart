import { Button } from "@/components/ui/button";
import { ACashRegisters } from "@/hooks/use-cashRegisters";
import {
  handleAssignInventories,
  handleRemoveInventories,
} from "../../hadlers";
import {
  ArrowUpRightSquare,
  MoreHorizontal,
  RefreshCcw,
  Trash2,
} from "lucide-react";
import { AssignInventories } from "@/endpoint/cash_registers/types";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { Value } from "./AssignedInventories";
import { useInventory } from "@/hooks";
import { motion } from "framer-motion";

interface Props {
  cashRegister: ACashRegisters | undefined;
  RemoveInventories: (
    cash_registers_id: string,
    assign: AssignInventories[]
  ) => Promise<any>;
  RefreshCashRegister: () => void;
  value: Value | undefined;
  setValue: React.Dispatch<React.SetStateAction<Value | undefined>>;
  AssignInventories: (
    cash_registers_id: string,
    assign: AssignInventories[]
  ) => Promise<any>;
}

export function Inventories({
  cashRegister,
  RemoveInventories,
  RefreshCashRegister,
  AssignInventories,
  setValue,
}: Props) {
  const { GetAInventory } = useInventory();
  return (
    <>
      {cashRegister?.box?.assigned_inventories?.length === 0 && (
        <span className="w-full flex items-end justify-center h-[40px] text-sm text-neutral-500">
          No inventories have been added
        </span>
      )}
      {cashRegister?.box?.assigned_inventories?.length !== 0 && (
        <motion.div layout className="flex flex-col pt-3 gap-1">
          {cashRegister?.box?.assigned_inventories
            ?.map(({ inventory_id, name }, i) => {
              return (
                <motion.section
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: ({ delay }) => ({
                      opacity: 0,
                      position: "relative",
                      left: -100,
                      transition: {
                        delay,
                        duration: 0.2,
                      },
                    }),
                    visible: ({ delay }) => ({
                      opacity: 1,
                      position: "relative",
                      left: 0,
                      transition: {
                        delay,
                        duration: 0.2,
                      },
                    }),
                  }}
                  custom={{ delay: (i + 1) * 0.1 }}
                  layoutId={inventory_id}
                  className="flex justify-between items-center border rounded-lg p-2"
                  key={inventory_id}
                >
                  <div>
                    <span className="text-sm capitalize">{name}</span>
                    <p className="text-sm text-neutral-500">
                      ID {inventory_id}
                    </p>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        onClick={() => {
                          handleRemoveInventories({
                            cashRegister,
                            RefreshCashRegister,
                            RemoveInventories,
                            id: inventory_id!,
                          });
                        }}
                      >
                        <Trash2 strokeWidth={1.5} className="mr-2 h-4 w-4" />
                        Remove
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={async () => {
                          if (inventory_id !== undefined) {
                            const data = await GetAInventory(inventory_id!);
                            if (data === undefined) return;
                            if (data?.inventory?.name === undefined) {
                              return handleRemoveInventories({
                                cashRegister,
                                RefreshCashRegister,
                                RemoveInventories,
                                id: inventory_id!,
                              });
                            }
                            handleAssignInventories({
                              AssignInventories,
                              cashRegister,
                              RefreshCashRegister,
                              setValue,
                              value: {
                                value: inventory_id,
                                name: data?.inventory?.name,
                              },
                            });
                          }
                        }}
                      >
                        <RefreshCcw
                          strokeWidth={1.5}
                          className="mr-2 h-4 w-4"
                        />
                        Refresh
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href={`/inventories/${inventory_id}`}>
                          <ArrowUpRightSquare
                            strokeWidth={1.5}
                            className="mr-2 h-4 w-4"
                          />
                          Go To Inventory
                        </Link>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </motion.section>
              );
            })
            .reverse()}
        </motion.div>
      )}
    </>
  );
}
