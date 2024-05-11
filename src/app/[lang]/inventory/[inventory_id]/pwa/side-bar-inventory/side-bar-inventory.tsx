import { ActionsInventory } from "./actions-inventory";
import { HeaderInventory } from "./header-inventory";
import { RecentActivityInventory } from "./recent-activity-inventory";

export function SideBarInventory() {
  return (
    <div className="flex pl-1 md:pr-5 w-full flex-col">
      <div className="flex md:z-10 flex-col gap-3 md:pb-3 bg-background md:sticky md:top-0">
        <HeaderInventory />
        <ActionsInventory />
      </div>
      <div className="max-md:hidden">
        <RecentActivityInventory />
      </div>
    </div>
  );
}
