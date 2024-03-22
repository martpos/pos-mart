import {
  ACashRegisterStatusProvider,
  CashRegisterProvider,
  InventoryProductsProvider,
} from "@/context-mart";
import { children } from "@/types";
import { SalesProvider } from "../salesContext";

export default function layout({ children }: children) {
  return (
    <CashRegisterProvider>
      <ACashRegisterStatusProvider>
        <InventoryProductsProvider>
          <SalesProvider>{children}</SalesProvider>
        </InventoryProductsProvider>
      </ACashRegisterStatusProvider>
    </CashRegisterProvider>
  );
}
