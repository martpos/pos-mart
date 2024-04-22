import { Button } from "@/components";
import { Package } from "lucide-react";

export function NoInventoriesCreated() {
  return (
    <div className="flex bg-background h-[500px] flex-col gap-3 items-center border rounded-lg justify-center">
      <Package className="w-10 h-10 stroke-[1px]" />
      <Button variant="link">Create my first inventory</Button>
    </div>
  );
}
