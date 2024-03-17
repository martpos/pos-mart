import {
  ACashRegisterStatusProvider,
  CashRegistersStatusProvider,
} from "@/context-mart/pos/cashRegisters";
import { children } from "@/types";

export default function Layout({ children }: children) {
  return (
    <CashRegistersStatusProvider>
      <ACashRegisterStatusProvider>{children}</ACashRegisterStatusProvider>
    </CashRegistersStatusProvider>
  );
}
