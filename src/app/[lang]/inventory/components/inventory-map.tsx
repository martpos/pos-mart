"use client";

import { useInventories } from "@/contexts";
import { InventoryCard, InventoryGrid } from "./inventory";

export function InventoryMap() {
  const { inventories } = useInventories();
  return (
    <div className="w-full flex flex-col max-sm:gap-3 sm:border sm:rounded-xl overflow-hidden">
      {inventories?.docs?.map((doc) => {
        return <InventoryGrid key={doc.uuid} {...doc} />;
      })}
      {inventories?.docs?.map((doc, i, arr) => {
        return (
          <InventoryCard
            className={i !== arr.length - 1 ? "border-b" : ""}
            key={doc.uuid}
            {...doc}
          />
        );
      })}
    </div>
  );
}
