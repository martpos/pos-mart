import { cn } from "@/models";
import { ProviderAFolder } from "./get-a-folder.context";
import { ProviderInventoryFolders } from "./get-inventory-folders.context";
import { ProviderSearchInventoryFolders } from "./search-inventory-folders.context";

export function ProviderFolder({ children }: cn) {
  return (
    <ProviderInventoryFolders>
      <ProviderSearchInventoryFolders>
        <ProviderAFolder>{children}</ProviderAFolder>
      </ProviderSearchInventoryFolders>
    </ProviderInventoryFolders>
  );
}
