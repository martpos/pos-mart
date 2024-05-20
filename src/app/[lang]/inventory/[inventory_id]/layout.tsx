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
import { ManyBasicProductsFolderProvider } from "@/contexts/basic-product/many-basic-products-from-an-folder";

export default function LayoutInventoryID({ children }: cn) {
  return (
    <InventoryProvider>
      <InventoryFoldersProvider>
        <LoadingInventory>
          <OpenFolderProvider>
            <FolderProvider>
              <ProviderSearchInventoryFolders>
                <ManyBasicProductsFolderProvider>
                  <ProviderBasicProductsCUD>
                    {children}
                  </ProviderBasicProductsCUD>
                </ManyBasicProductsFolderProvider>
              </ProviderSearchInventoryFolders>
            </FolderProvider>
          </OpenFolderProvider>
        </LoadingInventory>
      </InventoryFoldersProvider>
    </InventoryProvider>
  );
}
