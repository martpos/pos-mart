import {
  ACashRegisterStatusProvider,
  CashRegisterProvider,
  CashRegistersStatusProvider,
} from "@/context-mart";
import { children } from "@/types";
import { PanelCashRegister } from "./desing";

export default function Layout({ children }: children) {
  return (
    <CashRegisterProvider>
      <CashRegistersStatusProvider>
        <ACashRegisterStatusProvider>
          <PanelCashRegister />
          {children}
        </ACashRegisterStatusProvider>
      </CashRegistersStatusProvider>
    </CashRegisterProvider>
  );
}
