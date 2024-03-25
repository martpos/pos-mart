"use client";
import { useAccount } from "@/hooks";
import { children } from "@/types";
import { useInventory } from "@/context-mart";
import { Validator } from "@/components/Validator";
import { GettingInventory } from "..";
import { Private } from "../ecstatic/Private";
import { BadgesSkeleton, InfoBox, PaginationSkeleton } from "@/Patterns";
import { Loader } from "@/components/Loader";

export function LayoutPrivate({ children }: children) {
  const { dataInventory } = useInventory();
  const { account } = useAccount();

  return (
    <Validator isValid={dataInventory !== undefined} error={<Loader />}>
      <Validator isValid={dataInventory?.status === 204} error={<Private />}>
        <Validator isValid={account !== undefined} error={<Loader />}>
          {children}
        </Validator>
      </Validator>
    </Validator>
  );
}
