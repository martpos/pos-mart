"use client";

import { Badges, Section } from "@/Patterns";
import { SkeletonPage } from "../desing/components/Skeleton";
import { useCashRegister, useInventories } from "@/context-mart";
import { useEffect } from "react";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Box,
  Check,
  MoreHorizontal,
  Package,
  PackageCheck,
  Plus,
  RefreshCcw,
  Trash,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Button } from "@/components/ui/button";
import { useCashRegisters } from "@/hooks/use-cashRegisters";
import Link from "next/link";
import { Validator } from "@/components/Validator";

export default function Assigned() {
  const { cashRegister, updateCashRegister } = useCashRegister();
  const { AssignInventories, RemoveInventories } = useCashRegisters();
  const { inventories } = useInventories();

  if (cashRegister === undefined) {
    return <SkeletonPage />;
  }

  const InventoriesAssigned = cashRegister?.box?.assigned_inventories!;

  return (
    <div>
      <Section
        title="Assign inventories to this box"
        description="To sell your products successfully, make sure you assign at least one inventory to this box. Remember that you will only be able to sell products that are associated with a specific inventory."
      />
      <Section
        title={`Assigned ${InventoriesAssigned?.length}`}
        description=" "
      >
        {inventories?.map(({ name, uuid }, i) => {
          const IsUpdate = InventoriesAssigned.find((o) => o.name === name);
          const isAdded = InventoriesAssigned!.find(
            (objeto) => objeto.inventory_id === uuid
          );
          return (
            <TableRow
              className="w-full flex items-center justify-between rounded-md"
              key={i}
            >
              <TableCell className="flex items-center gap-1">
                <Badge
                  variant="secondary"
                  className={`w-10 h-10 flex items-center justify-center rounded-md p-0 ${
                    isAdded && "bg-green-500/10 hover:bg-green-500/10"
                  }`}
                >
                  <Validator
                    isValid={!isAdded}
                    error={
                      <PackageCheck
                        strokeWidth={1}
                        className="w-5 h-5 text-green-500"
                      />
                    }
                  >
                    <Package strokeWidth={1} className="w-5 h-5 opacity-30" />
                  </Validator>
                </Badge>
                <div className="flex flex-col">
                  <span className="capitalize text-base max-w-[100px] whitespace-nowrap overflow-hidden text-ellipsis">
                    {name}
                  </span>
                  <p className="text-xs opacity-50">{uuid}</p>
                </div>
              </TableCell>
              <TableCell>
                {InventoriesAssigned!.find(
                  (objeto) => objeto.inventory_id === uuid
                ) ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <div className="flex justify-end">
                        {!IsUpdate && (
                          <div className="w-0 h-0">
                            <div className="w-2 h-2 bg-yellow-500 relative left-8 bottom-[2px] rounded-full" />
                          </div>
                        )}
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </div>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        onClick={() => {
                          RemoveInventories(cashRegister?.box?.id!, [
                            { name, inventory_id: uuid },
                          ]);
                          updateCashRegister();
                        }}
                        className="flex gap-1 items-center"
                      >
                        <Trash strokeWidth={1.5} className="w-4 h-4" />
                        <span>Remove</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Link
                          className="flex gap-1 items-center"
                          href={`/inventories/${uuid}`}
                        >
                          <Box strokeWidth={1.5} className="w-4 h-4" />
                          <span>See inventory</span>
                        </Link>
                      </DropdownMenuItem>
                      {!IsUpdate && (
                        <DropdownMenuItem
                          onClick={() => {
                            AssignInventories(cashRegister?.box?.id!, [
                              { name: name, inventory_id: uuid },
                            ]);
                            updateCashRegister();
                          }}
                          className="flex gap-1 items-center border-yellow-500 border"
                        >
                          <RefreshCcw strokeWidth={1.5} className="w-4 h-4" />
                          <span>Update</span>
                        </DropdownMenuItem>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <Button
                    onClick={() => {
                      AssignInventories(cashRegister?.box?.id!, [
                        { name: name, inventory_id: uuid },
                      ]);
                      updateCashRegister();
                    }}
                    variant="ghost"
                    size="sm"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                )}
              </TableCell>
            </TableRow>
          );
        })}
      </Section>
    </div>
  );
}
