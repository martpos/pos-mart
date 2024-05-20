import { cn } from "@/models";
import { ProviderBasicProductsCUD } from "./basic-product-cud";
import { ProviderManyBasicProductsFolder } from "./many-basic-products-from-an-folder";

export function ProviderBasicProduct({ children }: cn) {
  return (
    <ProviderManyBasicProductsFolder>
      <ProviderBasicProductsCUD>{children}</ProviderBasicProductsCUD>
    </ProviderManyBasicProductsFolder>
  );
}
