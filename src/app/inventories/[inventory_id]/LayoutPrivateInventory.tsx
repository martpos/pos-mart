"use client";
import { PrivateInventory } from "@/app/inventories/[inventory_id]/PrivateInventory";
import { ComponentValidator } from "@/components/ComponentValidator";
import { useAccount, useGetAInventory } from "@/hooks";
import { children } from "@/types";
import { GettingInventory } from "./General";

export function LayoutPrivateInventory({ children }: children) {
  const { dataInventory } = useGetAInventory();
  const { account } = useAccount();

  const element = (
    <ComponentValidator
      condition={dataInventory?.status === 204}
      elementCheck={
        <ComponentValidator
          condition={account !== undefined}
          elementCheck={children}
          elementFaild={<GettingInventory />}
        />
      }
      elementFaild={<PrivateInventory />}
    />
  );

  return (
    <ComponentValidator
      condition={dataInventory === undefined}
      elementCheck={<GettingInventory />}
      elementFaild={element}
    />
  );
}
