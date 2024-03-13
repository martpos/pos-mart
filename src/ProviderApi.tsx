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
    <Suspense fallback={<div></div>}>
      <AuthProvider>
        <AccountProvider>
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
        </AccountProvider>
      </AuthProvider>
    </Suspense>
  );
}
