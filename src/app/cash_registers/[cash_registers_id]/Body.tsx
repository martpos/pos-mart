/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import * as React from "react";
import { useGetACashRegisters } from "@/hooks/use-cashRegisters";
import { AssignedInventories } from "./components/CardAssignedInventories/AssignedInventories";
import { Panel } from "./components/Panel";
import { SkeletonPage } from "./components/Skeleton";
import { CardEdit } from "./components/CardEdit";
import { ComponentValidator } from "@/components/ComponentValidator";
import { Error401 } from "@/components/Error401";
import { InfoBox } from "@/Patterns";

export function Body() {
  const { cashRegister, RefreshCashRegister } = useGetACashRegisters();

  if (cashRegister === undefined) {
    return <SkeletonPage />;
  }

  return (
    <ComponentValidator
      condition={cashRegister?.status! === 401}
      elementCheck={
        <Error401
          message={cashRegister?.message}
          href="/cash_registers"
          linkText="Go to back"
        />
      }
      elementFaild={
        <div>
          <Panel cashRegister={cashRegister} />
          <InfoBox alert>
            You still do not have any sales records in this box
          </InfoBox>
          {/* <div className="px-3 flex flex-col gap-3">
            <AssignedInventories
              RefreshCashRegister={RefreshCashRegister}
              cashRegister={cashRegister}
            />
            <CardEdit
              cashRegister={cashRegister}
              RefreshCashRegister={RefreshCashRegister}
            />
          </div> */}
        </div>
      }
    />
  );
}
