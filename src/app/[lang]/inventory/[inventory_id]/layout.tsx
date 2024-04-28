import { cn } from "@/models";
import {
  FolderProvider,
  InventoryFoldersProvider,
  InventoryProvider,
} from "@/contexts";
import { LoadingInventory } from "./components/loading-inventory";
import { OpenFolderProvider } from "./context/seleted-folder";

export default function LayoutInventoryID({ children }: cn) {
  return (
    <InventoryProvider>
      <InventoryFoldersProvider>
        <LoadingInventory>
          <OpenFolderProvider>
            <FolderProvider>{children}</FolderProvider>
          </OpenFolderProvider>
        </LoadingInventory>
      </InventoryFoldersProvider>
    </InventoryProvider>
  );
}
