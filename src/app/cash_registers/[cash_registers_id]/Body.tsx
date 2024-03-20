/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import * as React from "react";
import { SkeletonPage } from "./desing/components/Skeleton";
import { ComponentValidator } from "@/components/ComponentValidator";
import { Error401 } from "@/components/Error401";
import { InfoBox } from "@/Patterns";
import { useCashRegister } from "@/context-mart";

export function Body() {
  const { cashRegister } = useCashRegister();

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
          <InfoBox alert>
            You still do not have any sales records in this box
          </InfoBox>
        </div>
      }
    />
  );
}
