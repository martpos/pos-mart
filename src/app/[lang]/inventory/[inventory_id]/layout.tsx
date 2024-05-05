import { cn } from "@/models";
import {
  FolderProvider,
  InventoryFoldersProvider,
  InventoryProvider,
  ProviderSearchInventoryFolders,
} from "@/contexts";
import { LoadingInventory } from "./components/loading-inventory";
import { OpenFolderProvider } from "./context/seleted-folder";
import { ProviderProductMethodsCUD } from "@/contexts/pos/product";
import { ProviderFolderProducts } from "@/contexts/pos/product/folder-products.context";

export default function LayoutInventoryID({ children }: cn) {
  return (
    <InventoryProvider>
      <InventoryFoldersProvider>
        <LoadingInventory>
          <OpenFolderProvider>
            <FolderProvider>
              <ProviderProductMethodsCUD>
                <ProviderFolderProducts>
                  <ProviderSearchInventoryFolders>
                    {children}
                  </ProviderSearchInventoryFolders>
                </ProviderFolderProducts>
              </ProviderProductMethodsCUD>
            </FolderProvider>
          </OpenFolderProvider>
        </LoadingInventory>
      </InventoryFoldersProvider>
    </InventoryProvider>
  );
}
