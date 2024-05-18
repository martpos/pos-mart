"use client";

import { Render } from "@/components";
import { useInventory } from "@/contexts";
import { cn } from "@/models";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useDocumentTitle } from "usehooks-ts";

export function LoadingInventory({ children }: cn) {
  const { inventory, inventoryData } = useInventory();
  const [titleDocument, setTitleDocument] = useState("Inventories • POS Mart");
  let isErrors = inventoryData?.code === 401 || inventoryData?.code === 404;
  useDocumentTitle(titleDocument);

  useEffect(() => {
    if (isErrors) {
      setTitleDocument(`${inventoryData?.message} • POS Mart`);
      return;
    }
    setTitleDocument(`${inventory?.name ?? "Inventory"} • POS Mart`);
  }, [inventoryData, isErrors, inventory]);

  return (
    <Render
      condition={inventory !== undefined}
      failed={
        <div className="w-full h-[400px] flex justify-center items-center">
          <Loader2 className="stroke-1 animate-spin" />
        </div>
      }
    >
      <Render
        condition={!isErrors}
        failed={<span>{inventoryData?.message}</span>}
      >
        {children}
      </Render>
    </Render>
  );
}
