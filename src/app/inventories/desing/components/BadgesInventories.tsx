"use client";
import { Badges } from "@/Patterns";
import { useAccount } from "@/hooks";
import { useValues } from "..";

export function BadgesInventories() {
  const { account } = useAccount();
  const { badges, badgesFree } = useValues();
  return (
    <Badges badges={account?.suscription === "free" ? badgesFree : badges} />
  );
}
