"use client";

import { useGetACashRegisters } from "@/hooks/use-cashRegisters";
import { Panel } from "../components/Panel";
import { AssignedInventories } from "../components/CardAssignedInventories/AssignedInventories";
import { SkeletonPage } from "../components/Skeleton";

export default function Assigned() {
  const { cashRegister, RefreshCashRegister } = useGetACashRegisters();

  if (cashRegister === undefined) {
    return <SkeletonPage />;
  }

  return (
    <div>
      <Panel cashRegister={cashRegister} />
      <AssignedInventories
        RefreshCashRegister={RefreshCashRegister}
        cashRegister={cashRegister}
      />
    </div>
  );
}
