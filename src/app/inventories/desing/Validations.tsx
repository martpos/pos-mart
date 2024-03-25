"use client";
import { InfoBox } from "@/Patterns";
import { Validator } from "@/components/Validator";
import { InventoriesTable } from ".";
import { useInventories } from "@/context-mart";
import { useAccount } from "@/hooks";
import { Button } from "@/components/ui/button";
import { Plus, Search } from "lucide-react";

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
      <div className="pt-8 px-5 flex flex-col gap-5">
        <Validator
          isValid={dataInventories?.docs?.length !== 0}
          error={<InfoBox info>Without Inventories</InfoBox>}
        >
          <div className="flex flex-col gap-3">
            <div className="flex gap-2 max-sm:flex-col-reverse ">
              <Button
                variant="outline"
                className="w-full hover:bg-background flex justify-start"
              >
                <span className="opacity-50 flex gap-2 font-normal items-center">
                  <Search className="w-4 h-4" />
                  Search inventory, folder or product
                </span>
              </Button>
              <Button className="flex items-center gap-1">
                <Plus className="w-4 h-4" />
                Create an inventory
              </Button>
            </div>
          </div>
          <InventoriesTable />
        </Validator>
      </div>
    </Validator>
  );
}
