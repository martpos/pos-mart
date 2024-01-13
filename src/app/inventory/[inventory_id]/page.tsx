/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { FetchingInventoryById, GetFoldersInventory } from "@/hooks";
import { UnauthorizedInventory } from "@/components/Unauthorized";
import { SkeletonInventoryId } from "./Skeleton";
import { LayoutPage } from "@/components/LayoutPage";
import { Inventory } from "./Inventory";
import { Folders } from "./Folders";
import { Products } from "./Products";

export default function InventoryIdPage({ params }: any) {
  const { folders, dataFolders, loadingFolders } = GetFoldersInventory();
  const { inventory, loadingInventory, dataInventory } =
    FetchingInventoryById();

  const loadingName = loadingInventory
    ? "Loading..."
    : inventory?.name === ""
    ? "No Name"
    : inventory?.name;

  const countFolders = loadingFolders ? 0 : dataFolders?.totalDocs;

  const loadingDescription = loadingInventory
    ? "Loading..."
    : inventory?.description === ""
    ? "No Description"
    : inventory?.description;

  return (
    <LayoutPage>
      {inventory !== undefined && (
        <>
          {dataInventory?.status === 204 && (
            <Inventory
              panel_title={String(loadingName)}
              panel_description={String(loadingDescription)}
              count_folder={Number(countFolders)}
              params={params}
            >
              <Folders dataFolders={dataFolders} folders={folders} />
              <Products />
            </Inventory>
          )}
          {dataInventory?.status !== 204 && <UnauthorizedInventory />}
        </>
      )}
      {inventory === undefined && <SkeletonInventoryId />}
    </LayoutPage>
  );
}
