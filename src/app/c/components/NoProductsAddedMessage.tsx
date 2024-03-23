import { Layers } from "lucide-react";
import { useSales } from "../salesContext";

export function NoProductsAddedMessage() {
  const { productsToSell } = useSales();
  return (
    productsToSell?.length === 0 && (
      <div className="h-[400px] w-full flex flex-col pt-10 justify-center items-center">
        <Layers strokeWidth={1.5} className="opacity-50" />
        <p className="text-sm w-[80%] opacity-50 px-16 text-center">
          Here you will see the products you choose in your next sale
        </p>
      </div>
    )
  );
}
