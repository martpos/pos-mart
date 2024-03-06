import { Button } from "@/components/ui/button";
import { ACashRegisters, useCashRegisters } from "@/hooks/use-cashRegisters";
import { handleRemoveInventories } from "../../hadlers";
import { Trash2 } from "lucide-react";
import { AssignInventories } from "@/endpoint/cash_registers/types";

interface Props {
  cashRegister: ACashRegisters | undefined;
  RemoveInventories: (
    cash_registers_id: string,
    assign: AssignInventories[]
  ) => Promise<any>;
  RefreshCashRegister: () => void;
}

export function Inventories({
  cashRegister,
  RemoveInventories,
  RefreshCashRegister,
}: Props) {
  return (
    <>
      {cashRegister?.box?.assigned_inventories?.length === 0 && (
        <span className="w-full flex items-end justify-center h-[40px] text-sm text-neutral-500">
          No inventories have been added
        </span>
      )}
      {cashRegister?.box?.assigned_inventories?.length !== 0 && (
        <div className="flex flex-col pt-3 gap-1">
          {cashRegister?.box?.assigned_inventories?.map(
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
                      handleRemoveInventories({
                        cashRegister,
                        RefreshCashRegister,
                        RemoveInventories,
                        id: inventory_id!,
                      });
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
    </>
  );
}
