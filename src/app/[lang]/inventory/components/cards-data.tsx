"use client";

import { DataCard } from "@/components";
import { useInventories } from "@/contexts";
import { calculatePercentage } from "@/utilities";

export function CardsData() {
  const { inventories } = useInventories();
  return (
    <div className="flex w-full gap-5">
      <DataCard
        name="Inventories"
        value={inventories?.totalDocs ?? 0}
        description={`${inventories?.totalDocs ?? 0} of 10`}
        progress={calculatePercentage(inventories?.totalDocs ?? 0, 10)}
      />
      <DataCard
        name="Products"
        value={14413}
        description={"14413 of 180000"}
        progress={calculatePercentage(14413, 18000)}
      />
    </div>
  );
}
