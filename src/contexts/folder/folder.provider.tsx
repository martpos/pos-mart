import { cn } from "@/models";
import { ProviderAFolder } from "./get-a-folder.context";
import { ProviderInventoryFolders } from "./get-inventory-folders.context";
import { ProviderSearchInventoryFolders } from "./search-inventory-folders.context";
import { ProviderFolderCUD } from "./folder-cud.context";

export function ProviderFolder({ children }: cn) {
  return (
    <ProviderInventoryFolders>
      <ProviderSearchInventoryFolders>
        <ProviderAFolder>
          <ProviderFolderCUD>{children}</ProviderFolderCUD>
        </ProviderAFolder>
      </ProviderSearchInventoryFolders>
    </ProviderInventoryFolders>
  );
}
