"use client";
import { InfoBox } from "@/Patterns";
import { Validator } from "@/components/Validator";
import { BadgesInventories, InventoriesTable, PaginationInventories } from ".";
import { useInventories } from "@/context-mart";
import { useAccount } from "@/hooks";
import { InfoIcon, Package } from "lucide-react";

export function Validations() {
  const { account } = useAccount();
  const { dataInventories } = useInventories();

  return (
    <Validator
      isValid={dataInventories !== undefined || account !== undefined}
      error={
        <InfoBox loading>
          Loading inventory, this may take a moment. please wait
        </InfoBox>
      }
    >
      <div className="pt-8 px-5">
        <Validator
          isValid={dataInventories?.docs?.length !== 0}
          error={<InfoBox info>Without Inventories</InfoBox>}
        >
          <InventoriesTable />
        </Validator>
      </div>
    </Validator>
  );
}
