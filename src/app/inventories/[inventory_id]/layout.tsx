import {
  InventoryProvider,
  InventoryFoldersProvider,
  InventoryProductsProvider,
} from "@/context-mart";
import { PanelInventory } from "./desing";
import { children } from "@/types";
import { Suspense } from "react";

export default function layout({ children }: children) {
  return (
    <Suspense fallback={<div></div>}>
      <InventoryProvider>
        <InventoryFoldersProvider>
          <InventoryProductsProvider>
            <PanelInventory />
            {children}
          </InventoryProductsProvider>
        </InventoryFoldersProvider>
      </InventoryProvider>
    </Suspense>
  );
}
