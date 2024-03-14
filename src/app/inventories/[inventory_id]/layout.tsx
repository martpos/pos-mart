import {
  InventoryProvider,
  InventoryFoldersProvider,
  InventoryProductsProvider,
} from "@/context-mart";
import { LayoutPrivate } from "./desing/components/LayoutPrivate";
import { PanelInventory } from "./desing";
import { children } from "@/types";
import { Suspense } from "react";

export default function layout({ children }: children) {
  return (
    <Suspense fallback={<div></div>}>
      <InventoryProvider>
        <InventoryFoldersProvider>
          <InventoryProductsProvider>
            <LayoutPrivate>
              <PanelInventory />
              {children}
            </LayoutPrivate>
          </InventoryProductsProvider>
        </InventoryFoldersProvider>
      </InventoryProvider>
    </Suspense>
  );
}
