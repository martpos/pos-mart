import { cn } from "@/models";
import {
  FolderProvider,
  InventoryFoldersProvider,
  InventoryProvider,
  ProviderSearchInventoryFolders,
} from "@/contexts";
import { LoadingInventory } from "./components/loading-inventory";
import { OpenFolderProvider } from "./context/seleted-folder";
import { ProviderProductMethodsCUD, ProviderFolderProducts } from "@/contexts";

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
