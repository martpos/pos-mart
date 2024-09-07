import { HeaderInventories } from "./components";
import { InventoryMap } from "./components/inventory-map";

export default function InventoryPage() {
  return (
    <div className="flex w-full justify-center">
      <div className="w-full flex-col flex max-w-[1250px]">
        <HeaderInventories />
        <InventoryMap />
      </div>
    </div>
  );
}
