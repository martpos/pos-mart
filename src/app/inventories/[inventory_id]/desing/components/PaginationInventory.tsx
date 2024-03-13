"use client";
import { Pagination } from "@/Patterns";
import { useValuesInventory } from "..";
import { useInventoryFolders } from "@/context-mart";

export default function PaginationInventory() {
  const { dataInventoryFolders, inventoryFolders, updateInventoryFolders } =
    useInventoryFolders();
  const { back, next } = useValuesInventory();

  return (
    <Pagination
      page={dataInventoryFolders?.page}
      results={inventoryFolders?.length}
      back={{
        disabled: (dataInventoryFolders?.page ?? 1) === 1,
        onClick: back,
      }}
      next={{
        disabled:
          (dataInventoryFolders?.page! ?? 1) >=
          dataInventoryFolders?.totalPages!,
        onClick: next,
      }}
      refresh={updateInventoryFolders}
    />
  );
}
