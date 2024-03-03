import { children } from "./types";
import { ProductProvider } from "./context/product";
import {
  AuthProvider,
  FolderProvider,
  InventoryProvider,
  AccountProvider,
} from "./context";

export function ProviderApi({ children }: children) {
  return (
    <AuthProvider>
      <AccountProvider>
        <InventoryProvider>
          <FolderProvider>
            <ProductProvider>{children}</ProductProvider>
          </FolderProvider>
        </InventoryProvider>
      </AccountProvider>
    </AuthProvider>
  );
}
