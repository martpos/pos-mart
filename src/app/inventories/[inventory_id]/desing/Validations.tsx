"use client";

import { Validator } from "@/components/Validator";
import { useAccount, useGetFoldersInventory } from "@/hooks";
import { BadgesInventory, FolderTable } from "./components";
import PaginationInventory from "./components/PaginationInventory";
import { BadgesSkeleton, InfoBox, PaginationSkeleton } from "@/Patterns";
import { useInventoryFolders, useInventoryProducts } from "@/context-mart";
import { Button } from "@/components/ui/button";
import { Folders, Search } from "lucide-react";
import { Loader } from "@/components/Loader";

export function Validations() {
  const { dataInventoryFolders, inventoryFolders } = useInventoryFolders();
  const { account } = useAccount();

  return (
    <Validator
      isValid={dataInventoryFolders !== undefined || account !== undefined}
      error={<Loader />}
    >
      <div className="flex flex-col gap-3 pt-8">
        <div className="flex flex-col px-5 gap-3">
          <div className="flex gap-2 max-sm:flex-col-reverse ">
            <Button
              variant="outline"
              className="w-full hover:bg-background flex justify-start"
            >
              <span className="opacity-50 flex gap-2 font-normal items-center">
                <Search className="w-4 h-4" />
                Search folder or product
              </span>
            </Button>
            <Button className="flex items-center gap-1">
              Create an folder
            </Button>
          </div>
        </div>
        <Validator isValid={dataInventoryFolders?.totalDocs === 0}>
          <InfoBox error>
            You do not have any folders created in this inventory
          </InfoBox>
        </Validator>
        <Validator
          isValid={
            dataInventoryFolders?.totalDocs !== 0 &&
            inventoryFolders?.length === 0
          }
        >
          <InfoBox error>No folders</InfoBox>
        </Validator>
        <Validator
          isValid={inventoryFolders !== undefined}
          error={
            <InfoBox loading>
              Searching your folders, this may take a while. please wait
            </InfoBox>
          }
        >
          <FolderTable />
        </Validator>
      </div>
    </Validator>
  );
}
