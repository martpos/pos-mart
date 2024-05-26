import {
  FolderActionsProvider,
  FolderProvider,
  InventoryFoldersProvider,
  InventoryFoldersSearchProvider,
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
            <InventoryFoldersSearchProvider>
              <FolderProvider>
                <FolderActionsProvider>
                  <ProviderBasicProduct>{children}</ProviderBasicProduct>
                </FolderActionsProvider>
              </FolderProvider>
            </InventoryFoldersSearchProvider>
          </OpenFolderProvider>
        </LoaderInventoryHoc>
      </InventoryFoldersProvider>
    </InventoryProvider>
  );
}
