import {
  InventoryProvider,
  InventoryFoldersProvider,
  InventoryProductsProvider,
} from "@/context-mart";
import { LayoutPrivate } from "./desing/components/LayoutPrivate";
import { PanelInventory } from "./desing";
import { children } from "@/types";
import { Suspense } from "react";
import { Loader } from "@/components/Loader";

export default function layout({ children }: children) {
  return (
    <Suspense fallback={<Loader />}>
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
