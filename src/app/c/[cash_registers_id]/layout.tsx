import {
  ACashRegisterStatusProvider,
  CashRegisterProvider,
  InventoryProductsProvider,
} from "@/context-mart";
import { children } from "@/types";

export default function layout({ children }: children) {
  return (
    <CashRegisterProvider>
      <ACashRegisterStatusProvider>
        <InventoryProductsProvider>{children}</InventoryProductsProvider>
      </ACashRegisterStatusProvider>
    </CashRegisterProvider>
  );
}
