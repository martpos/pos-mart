import { children } from "./types";
import { ProductProvider } from "./context/product";
import {
  AuthProvider,
  FolderProvider,
  InventoryProvider,
  AccountProvider,
  CashRegistersProvider,
} from "./context";
import { InventoriesProvider } from "@/context-mart";
import { Suspense } from "react";

export function ProviderApi({ children }: children) {
  return (
    <Suspense fallback={<div></div>}>
      <AuthProvider>
        <AccountProvider>
          <InventoriesProvider>
            <CashRegistersProvider>
              <InventoryProvider>
                <FolderProvider>
                  <ProductProvider>{children}</ProductProvider>
                </FolderProvider>
              </InventoryProvider>
            </CashRegistersProvider>
          </InventoriesProvider>
        </AccountProvider>
      </AuthProvider>
    </Suspense>
  );
}
