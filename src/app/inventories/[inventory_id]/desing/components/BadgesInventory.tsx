"use client";
import { Badges } from "@/Patterns";
import { useValuesInventory } from "..";
import { useAccount } from "@/hooks";

export function BadgesInventory() {
  const { badges, badgesFree } = useValuesInventory();
  const { account } = useAccount();
  return (
    <Badges badges={account?.suscription === "free" ? badgesFree : badges} />
  );
}
