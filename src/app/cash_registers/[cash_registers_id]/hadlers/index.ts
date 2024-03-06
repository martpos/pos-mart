import { AssignInventories } from "@/endpoint/cash_registers/types";
import { ACashRegisters } from "@/hooks/use-cashRegisters";
import { toast } from "sonner";
import { Value } from "../components/CardAssignedInventories/AssignedInventories";

interface AssignType {
  value: Value | undefined;
  cashRegister: ACashRegisters | undefined;
  setValue: React.Dispatch<React.SetStateAction<Value | undefined>>;
  AssignInventories: (
    cash_registers_id: string,
    assign: AssignInventories[]
  ) => Promise<any>;
  RefreshCashRegister: () => void;
}

interface RemoveType {
  cashRegister: ACashRegisters | undefined;
  id: string;
  RemoveInventories: (
    cash_registers_id: string,
    assign: AssignInventories[]
  ) => Promise<any>;
  RefreshCashRegister: () => void;
}

export const handleAssignInventories = async ({
  cashRegister,
  value,
  AssignInventories,
  RefreshCashRegister,
  setValue,
}: AssignType) => {
  if (value?.value === undefined) return;
  const assign = [{ inventory_id: value?.value, name: value?.name }];
  toast.promise(AssignInventories(cashRegister?.box?.id!, assign), {
    loading: "Assigning",
    success(data) {
      RefreshCashRegister();
      setValue(undefined);
      return data.message;
    },
    error: "Error assigning",
  });
};

export const handleRemoveInventories = async ({
  RefreshCashRegister,
  RemoveInventories,
  cashRegister,
  id,
}: RemoveType) => {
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
