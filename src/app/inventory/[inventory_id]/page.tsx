/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import {
  FetchingInventoryById,
  GetFoldersInventory,
  GetInventoryProducts,
} from "@/hooks";
import { UnauthorizedInventory } from "@/components/Unauthorized";
import { LayoutPage } from "@/components/LayoutPage";
import { Button } from "@/components/ui/button";
import { Inventory } from "./Inventory";
import { Folders } from "./Folders";
import { SkeletonInventoryId } from "./Skeleton";
import { useSearchParams } from "next/navigation";

export default function InventoryIdPage({ params }: any) {
  const { folders, dataFolders, loadingFolders } = GetFoldersInventory();
  const { dataProducts } = GetInventoryProducts();
  const searchParams = useSearchParams();

  const page = searchParams.get("page");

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
      <div>{page}</div>
      {inventory !== undefined && (
        <>
          {dataInventory?.status === 204 && (
            <Inventory
              panel_title={String(loadingName)}
              panel_description={String(loadingDescription)}
              count_folder={Number(countFolders)}
              count_inventory={Number(dataProducts?.totalDocs)}
              params={params}
            >
              <Folders dataFolders={dataFolders} folders={folders} />
              <div className="h-[50px] items-center p-3 flex justify-between">
                <p className="text-neutral-500 text-sm">
                  Page {dataFolders?.page} of {dataFolders?.totalPages}
                </p>
                <div className="flex gap-3 h-full items-center">
                  <Button
                    disabled={dataFolders?.page === 1}
                    variant="outline"
                    size="sm"
                  >
                    Back
                  </Button>
                  <Button variant="outline" size="sm">
                    Next
                  </Button>
                </div>
              </div>
            </Inventory>
          )}
          {dataInventory?.status !== 204 && <UnauthorizedInventory />}
        </>
      )}
      {inventory === undefined && <SkeletonInventoryId />}
    </LayoutPage>
  );
}
