import {
  FolderProvider,
  InventoryFoldersProvider,
  InventoryProvider,
  ProviderSearchInventoryFolders,
} from "@/contexts";
import { ProviderBasicProductsCUD } from "@/contexts/basic-product/basic-product-cud";
import { cn } from "@/models";
import { LoadingInventory } from "./components/loading-inventory";
import { OpenFolderProvider } from "./context/seleted-folder";

export default function LayoutInventoryID({ children }: cn) {
  return (
    <InventoryProvider>
      <InventoryFoldersProvider>
        <LoadingInventory>
          <OpenFolderProvider>
            <FolderProvider>
              <ProviderSearchInventoryFolders>
                <ProviderBasicProductsCUD>{children}</ProviderBasicProductsCUD>
              </ProviderSearchInventoryFolders>
            </FolderProvider>
          </OpenFolderProvider>
        </LoadingInventory>
      </InventoryFoldersProvider>
    </InventoryProvider>
  );
}
