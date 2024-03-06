import * as React from "react";
import { Check, ChevronsUpDown, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Command,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ACashRegisters, useCashRegisters } from "@/hooks/use-cashRegisters";
import { useInventory } from "@/hooks";
import { TypeInventory } from "@/types";
import { toast } from "sonner";
import { handleAssignInventories } from "../../hadlers";
import { Combox } from "./Combox";
import { Inventories } from "./Inventories";

interface Props {
  cashRegister: ACashRegisters | undefined;
  RefreshCashRegister: () => void;
}

export interface Value {
  value: string | undefined;
  name: string;
}

export function AssignedInventories({
  cashRegister,
  RefreshCashRegister,
}: Props) {
  const [inventories, setInventories] = React.useState<
    TypeInventory[] | undefined
  >();
  const { AssignInventories, RemoveInventories } = useCashRegisters();
  const [value, setValue] = React.useState<Value | undefined>();

  return (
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
          <Combox
            inventories={inventories}
            setInventories={setInventories}
            setValue={setValue}
            value={value}
          />
          <div>
            <Button
              onClick={() => {
                handleAssignInventories({
                  AssignInventories,
                  cashRegister,
                  RefreshCashRegister,
                  setValue,
                  value,
                });
              }}
              variant="secondary"
            >
              Add
            </Button>
          </div>
        </div>
        <Inventories
          RefreshCashRegister={RefreshCashRegister}
          RemoveInventories={RemoveInventories}
          cashRegister={cashRegister}
        />
      </CardContent>
    </Card>
  );
}
