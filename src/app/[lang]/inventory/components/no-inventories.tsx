import { Package } from "lucide-react";

export function NoInventories() {
  return (
    <div className="flex bg-background flex-col gap-3 items-center border rounded-lg justify-center h-full">
      <Package className="w-10 h-10 stroke-[1px]" />
      <span>No Inventories Created</span>
    </div>
  );
}
