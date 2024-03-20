import { children } from "./types";
import { ProductProvider } from "./context/product";
import {
  AuthProvider,
  FolderProvider,
  AccountProvider,
  CashRegistersProvider,
} from "./context";
import {
  CudsInventoryProvider,
  FoldersProvider,
  InventoriesProvider,
  ProductsProvider,
} from "@/context-mart";
import { Suspense } from "react";
import { Loader } from "./components/Loader";

export function ProviderApi({ children }: children) {
  return (
    <AuthProvider>
      <AccountProvider>
        <Suspense fallback={<Loader />}>
          <CudsInventoryProvider>
            <InventoriesProvider>
              <FoldersProvider>
                <ProductsProvider>
                  <CashRegistersProvider>
                    <FolderProvider>
                      <ProductProvider>{children}</ProductProvider>
                    </FolderProvider>
                  </CashRegistersProvider>
                </ProductsProvider>
              </FoldersProvider>
            </InventoriesProvider>
          </CudsInventoryProvider>
        </Suspense>
      </AccountProvider>
    </AuthProvider>
  );
}
