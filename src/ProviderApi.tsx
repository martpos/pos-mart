import { children } from "./types";
import { ProductProvider } from "./context/product";
import {
  AuthProvider,
  FolderProvider,
  InventoryProvider,
  AccountProvider,
  CashRegistersProvider,
} from "./context";

export function ProviderApi({ children }: children) {
  return (
    <AuthProvider>
      <AccountProvider>
        <CashRegistersProvider>
          <InventoryProvider>
            <FolderProvider>
              <ProductProvider>{children}</ProductProvider>
            </FolderProvider>
          </InventoryProvider>
        </CashRegistersProvider>
      </AccountProvider>
    </AuthProvider>
  );
}
