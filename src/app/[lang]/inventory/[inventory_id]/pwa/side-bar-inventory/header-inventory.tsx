"use client";

import { useInventory } from "@/contexts";

export function HeaderInventory() {
  const { inventory } = useInventory();

  return (
    <div className="flex flex-col w-full overflow-hidden items-start">
      <h1 className="break-words w-full">{inventory?.name}</h1>
      <p className="text-sm break-words w-full text-neutral-500">
        {inventory?.description ?? "No description"}
      </p>
    </div>
  );
}
