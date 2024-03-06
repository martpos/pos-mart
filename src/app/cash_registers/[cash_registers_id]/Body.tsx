/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import * as React from "react";
import { useGetACashRegisters } from "@/hooks/use-cashRegisters";
import { AssignedInventories } from "./components/CardAssignedInventories/AssignedInventories";
import { Panel } from "./components/Panel";
import { SkeletonPage } from "./components/Skeleton";
import { CardEdit } from "./components/CardEdit";

export function Body() {
  const { cashRegister, RefreshCashRegister } = useGetACashRegisters();

  if (cashRegister === undefined) {
    return <SkeletonPage />;
  }

  return (
    <div>
      <Panel cashRegister={cashRegister} />
      <div className="px-3 flex flex-col gap-3">
        <AssignedInventories
          RefreshCashRegister={RefreshCashRegister}
          cashRegister={cashRegister}
        />
        <CardEdit
          cashRegister={cashRegister}
          RefreshCashRegister={RefreshCashRegister}
        />
      </div>
    </div>
  );
}
