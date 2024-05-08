import { LayoutSideBarContent } from "./components/layout-inventory-content";
import { ContentInventory } from "./content-inventory/content-inventory";
import { SideBarInventory } from "./side-bar-inventory/side-bar-inventory";

export function InventoryContentPwa() {
  return (
    <LayoutSideBarContent sidebar={<SideBarInventory />}>
      <ContentInventory />
    </LayoutSideBarContent>
  );
}
