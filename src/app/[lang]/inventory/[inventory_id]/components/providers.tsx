import {
  FolderActionsProvider,
  FolderProvider,
  InventoryFoldersProvider,
  InventoryProvider,
  OpenFolderProvider,
  ProviderBasicProduct,
} from '@/contexts';
import { cn } from '@/models';
import { LoaderInventoryHoc } from './loader-inventory.hoc';

export function ProvidersInventoryID({ children }: cn) {
  return (
    <InventoryProvider>
      <InventoryFoldersProvider>
        <LoaderInventoryHoc>
          <OpenFolderProvider>
            <FolderProvider>
              <FolderActionsProvider>
                <ProviderBasicProduct>{children}</ProviderBasicProduct>
              </FolderActionsProvider>
            </FolderProvider>
          </OpenFolderProvider>
        </LoaderInventoryHoc>
      </InventoryFoldersProvider>
    </InventoryProvider>
  );
}
