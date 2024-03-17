import { children } from "./types";
import { ProductProvider } from "./context/product";
import {
  AuthProvider,
  FolderProvider,
  InventoryProvider,
  AccountProvider,
  CashRegistersProvider,
} from "./context";
import {
  FoldersProvider,
  InventoriesProvider,
  ProductsProvider,
} from "@/context-mart";
import { Suspense } from "react";

export function ProviderApi({ children }: children) {
  return (
    <AuthProvider>
      <AccountProvider>
        <Suspense fallback={<div></div>}>
          <InventoriesProvider>
            <FoldersProvider>
              <ProductsProvider>
                <CashRegistersProvider>
                  <InventoryProvider>
                    <FolderProvider>
                      <ProductProvider>{children}</ProductProvider>
                    </FolderProvider>
                  </InventoryProvider>
                </CashRegistersProvider>
              </ProductsProvider>
            </FoldersProvider>
          </InventoriesProvider>
        </Suspense>
      </AccountProvider>
    </AuthProvider>
  );
}
