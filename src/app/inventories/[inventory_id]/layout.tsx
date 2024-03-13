import {
  InventoryProvider,
  InventoryFoldersProvider,
  InventoryProductsProvider,
} from "@/context-mart";
import { PanelInventory } from "./desing";
import { children } from "@/types";

export default function layout({ children }: children) {
  return (
    <InventoryProvider>
      <InventoryFoldersProvider>
        <InventoryProductsProvider>
          <PanelInventory />
          {children}
        </InventoryProductsProvider>
      </InventoryFoldersProvider>
    </InventoryProvider>
  );
}
