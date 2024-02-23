"use client";
import { PrivateInventory } from "@/app/inventories/[inventory_id]/PrivateInventory";
import { ComponentValidator } from "@/components/ComponentValidator";
import { FetchingInventoryById } from "@/hooks";
import { children } from "@/types";
import { LoadingPage } from "../LoadingPage";

export function LayoutPrivateInventory({ children }: children) {
  const { dataInventory } = FetchingInventoryById();

  const element = (
    <ComponentValidator
      condition={dataInventory?.status === 204}
      elementCheck={children}
      elementFaild={<PrivateInventory />}
    />
  );

  return (
    <ComponentValidator
      condition={dataInventory !== undefined}
      elementCheck={element}
      elementFaild={<LoadingPage />}
    />
  );
}
