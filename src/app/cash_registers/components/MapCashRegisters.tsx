import { CashRegisters } from "./CashRegisters";
import { CashRegistersData } from "@/endpoint/cash_registers/types";

interface Props {
  cashRegisters: CashRegistersData | undefined;
}

export function MapCashRegisters({ cashRegisters }: Props) {
  return (
    <>
      {cashRegisters?.boxes?.docs?.map(({ id, name, code }) => {
        return <CashRegisters key={id} id={id} code={code} name={name} />;
      })}
      {cashRegisters?.boxes.docs?.length === 0 && (
        <span className="w-full h-[300px] flex items-center justify-center text-sm text-neutral-500">
          No cash registers
        </span>
      )}
    </>
  );
}
