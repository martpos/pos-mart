import { Button } from "@/components";
import { Package2 } from "lucide-react";

export default function InventoryPage() {
  return (
    <>
      <div className="flex flex-1 items-center justify-center rounded-lg">
        <div className="flex flex-col items-center gap-3">
          <Package2 className="h-8 w-8 stroke-1" />
          <div className="grid gap-2">
            <h2 className="font-bold text-center text-2xl">
              Create a new inventory
            </h2>
            <p className="text-gray-500 text-center dark:text-gray-400">
              Start by creating a new inventory to organize your products.
            </p>
          </div>
          <Button>Create</Button>
        </div>
      </div>
    </>
  );
}
