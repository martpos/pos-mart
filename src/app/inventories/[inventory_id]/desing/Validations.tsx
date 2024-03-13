"use client";

import { Validator } from "@/components/Validator";
import { useAccount, useGetFoldersInventory } from "@/hooks";
import { BadgesInventory, FolderTable } from "./components";
import PaginationInventory from "./components/PaginationInventory";
import { BadgesSkeleton, InfoBox, PaginationSkeleton } from "@/Patterns";
import { useInventoryFolders } from "@/context-mart";

export function Validations() {
  const { dataInventoryFolders, inventoryFolders } = useInventoryFolders();
  const { account } = useAccount();

  return (
    <Validator
      isValid={dataInventoryFolders !== undefined || account !== undefined}
      error={
        <div>
          <BadgesSkeleton badges={2} />
          <PaginationSkeleton />
          <InfoBox loading>
            Searching your folders, this may take a while. please wait
          </InfoBox>
        </div>
      }
    >
      <div>
        <BadgesInventory />
        <PaginationInventory />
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
