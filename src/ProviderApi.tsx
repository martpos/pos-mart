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

export function ProviderApi({ children }: children) {
  return (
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
  );
}
