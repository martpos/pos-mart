import { Separator } from "@/components";
import { AboutInventory } from "./components/about-inventory";
import { SelectedFolder } from "./components/selected-folder/selected-folder";
import { InventoryContentPwa } from "./pwa";

export default function PageInventoryId() {
  return (
    <>
      <InventoryContentPwa />
      {/* <div className="flex flex-col gap-5 w-full h-full">
        <div className="flex w-full max-md:flex-col gap-3">
          <AboutInventory />
          <Separator
            orientation="vertical"
            className="h-screen max-md:hidden"
          />
          <SelectedFolder />
        </div>
      </div> */}
    </>
  );
}
