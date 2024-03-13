"use client";

import { useGetACashRegisters } from "@/hooks/use-cashRegisters";
import { Panel } from "../components/Panel";
import { SkeletonPage } from "../components/Skeleton";
import { CardEdit } from "../components/CardEdit";

export default function Config() {
  const { cashRegister, RefreshCashRegister } = useGetACashRegisters();

  if (cashRegister === undefined) {
    return <SkeletonPage />;
  }

  return (
    <div>
      <Panel cashRegister={cashRegister} />
      <CardEdit
        cashRegister={cashRegister}
        RefreshCashRegister={RefreshCashRegister}
      />
    </div>
  );
}
