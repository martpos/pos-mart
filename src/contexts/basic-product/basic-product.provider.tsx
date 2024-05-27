import { cn } from '@/models';
import { BasicProductActionsProvider } from './basic-product-actions';
import { BasicProductsFolderProvider } from './basic-products-folder';

export function ProviderBasicProduct({ children }: cn) {
  return (
    <BasicProductsFolderProvider>
      <BasicProductActionsProvider>{children}</BasicProductActionsProvider>
    </BasicProductsFolderProvider>
  );
}
