"use client";

import { useCashRegisters } from "@/hooks/use-cashRegisters";
import { Panel } from "./components/Panel";
import { MapCashRegisters } from "./components/MapCashRegisters";
import { SkeletonPage } from "./[cash_registers_id]/components/Skeleton";
import { PlanFree } from "@/subscriptionPlans";

export function Body() {
  const { cashRegisters } = useCashRegisters();

  if (cashRegisters === undefined) {
    return <SkeletonPage />;
  }

  return (
    <div>
      <Panel
        count={cashRegisters?.boxes?.docs?.length}
        maxCount={PlanFree.cash_register}
        plan="free"
      />
      <div className="px-3 flex flex-col gap-1">
        <MapCashRegisters cashRegisters={cashRegisters!} />
      </div>
    </div>
  );
}
