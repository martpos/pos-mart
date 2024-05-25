import { cn } from "@/models";
import { InventoryProvider, ProviderFolder } from "@/contexts";
import { ProviderBasicProduct } from "@/contexts/basic-product/";
import { LoadingInventory } from "./components/loading-inventory";
import { OpenFolderProvider } from "./context/seleted-folder";

export default function LayoutInventoryID({ children }: cn) {
  return (
    <InventoryProvider>
      <LoadingInventory>
        <OpenFolderProvider>
          <ProviderFolder>
            <ProviderBasicProduct>{children}</ProviderBasicProduct>
          </ProviderFolder>
        </OpenFolderProvider>
      </LoadingInventory>
    </InventoryProvider>
  );
}
