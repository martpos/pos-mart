"use client";

import { useCashRegisters } from "@/hooks/use-cashRegisters";
import { Panel as ActionPanel } from "./components/Panel";
import { Header, Navigation, Badges } from "@/Patterns";
import { MapCashRegisters } from "./components/MapCashRegisters";
import { SkeletonPage } from "./[cash_registers_id]/components/Skeleton";
import { PlanFree } from "@/subscriptionPlans";
import { Plus } from "lucide-react";
import { useAccount } from "@/hooks";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function Body() {
  const { cashRegisters } = useCashRegisters();
  const { account } = useAccount();

  if (cashRegisters === undefined) {
    return <SkeletonPage />;
  }

  const badgesPlanFree = [
    {
      label: "Boxes",
      fact: `${cashRegisters.boxes.totalDocs?.toLocaleString()}/${
        PlanFree.cash_register
      }`,
    },
  ];

  const badges = [
    {
      label: "Boxes",
      fact: `${cashRegisters.boxes.totalDocs?.toLocaleString()}/${
        PlanFree.cash_register
      }`,
    },
  ];

  return (
    <div>
      <Header
        title="Cash Registers"
        back="/"
        action={
          <Button className="rounded-md flex gap-1" size="xs" asChild>
            <Link href={"/"}>
              <Plus className="w-4 h-4" />
              <span>Create a cash register</span>
            </Link>
          </Button>
        }
      />
      <Navigation
        buttons={[{ text: "All Boxes", href: "/cash_registers" }]}
        point={{ show: true, animation: false }}
      />
      <Badges
        badges={account?.suscription === "free" ? badgesPlanFree : badges}
      />
      <div className="px-3 flex flex-col gap-1">
        <MapCashRegisters cashRegisters={cashRegisters!} />
      </div>
    </div>
  );
}
