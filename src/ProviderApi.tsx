import { children } from "./types";
import { ProductProvider } from "./context/product";
import {
  AuthProvider,
  FolderProvider,
  InventoryProvider,
  ProfileUserProvider,
} from "./context";

export function ProviderApi({ children }: children) {
  return (
    <AuthProvider>
      <ProfileUserProvider>
        <InventoryProvider>
          <FolderProvider>
            <ProductProvider>{children}</ProductProvider>
          </FolderProvider>
        </InventoryProvider>
      </ProfileUserProvider>
    </AuthProvider>
  );
}
