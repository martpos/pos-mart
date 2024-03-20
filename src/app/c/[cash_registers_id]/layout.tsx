import {
  CashRegisterProvider,
  InventoryProductsProvider,
} from "@/context-mart";
import { children } from "@/types";

export default function layout({ children }: children) {
  return (
    <CashRegisterProvider>
      <InventoryProductsProvider>{children}</InventoryProductsProvider>
    </CashRegisterProvider>
  );
}
