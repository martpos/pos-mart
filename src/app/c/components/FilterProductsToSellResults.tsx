import { ProductToSell } from ".";
import { useSales } from "../salesContext";

export function FilterProductsToSellResults() {
  const { filterProductsToSellResults } = useSales();
  return (
    filterProductsToSellResults.length !== 0 && (
      <div className="w-full flex flex-col items-center">
        <span className="text-start text-sm pb-2 opacity-50 w-full px-2">
          Results
        </span>
        <ProductToSell products={filterProductsToSellResults} />
        <span className="text-start pt-3 text-sm opacity-50 w-full px-2">
          Added products
        </span>
      </div>
    )
  );
}
