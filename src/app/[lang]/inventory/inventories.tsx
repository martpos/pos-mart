"use client";
import { useInventories } from "@/contexts";

export function Inventories() {
  const { inventories } = useInventories();

  return <div>{inventories?.totalDocs}</div>;
}
