import * as React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ACashRegisters, useCashRegisters } from "@/hooks/use-cashRegisters";
import { Inventories } from "./Inventories";
import { DrawerSearchInventory } from "./Drawer";
import { Section } from "@/Patterns";

interface Props {
  cashRegister: ACashRegisters | undefined;
  RefreshCashRegister: () => void;
}

export interface Value {
  value: string | undefined;
  name?: string;
}

export function AssignedInventories({
  cashRegister,
  RefreshCashRegister,
}: Props) {
  const { AssignInventories, RemoveInventories } = useCashRegisters();
  const [value, setValue] = React.useState<Value | undefined>();

  return (
    <>
      <Section
        title="Assigned inventories"
        description="Assign the necessary inventories to this cash register, to record
          sales from the added inventories"
      >
        <div className="w-full">
          <DrawerSearchInventory
            cashRegister={cashRegister}
            RefreshCashRegister={RefreshCashRegister}
          />
        </div>
        <Inventories
          RefreshCashRegister={RefreshCashRegister}
          RemoveInventories={RemoveInventories}
          cashRegister={cashRegister}
          AssignInventories={AssignInventories}
          setValue={setValue}
          value={value}
        />
      </Section>
    </>
  );
}
