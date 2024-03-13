"use client";
import { useAccount } from "@/hooks";
import { children } from "@/types";
import { useInventory } from "@/context-mart";
import { Validator } from "@/components/Validator";
import { GettingInventory } from "..";
import { Private } from "../ecstatic/Private";
import { BadgesSkeleton, InfoBox, PaginationSkeleton } from "@/Patterns";

export function LayoutPrivate({ children }: children) {
  const { dataInventory } = useInventory();
  const { account } = useAccount();

  return (
    <Validator
      isValid={dataInventory !== undefined}
      error={<GettingInventory />}
    >
      <Validator isValid={dataInventory?.status === 204} error={<Private />}>
        <Validator
          isValid={account !== undefined}
          error={
            <div>
              <BadgesSkeleton />
              <PaginationSkeleton />
              <InfoBox loading>Getting inventory. Please wait</InfoBox>
            </div>
          }
        >
          {children}
        </Validator>
      </Validator>
    </Validator>
  );
}
