"use client";

import { useCashRegisters } from "@/hooks/use-cashRegisters";
import { Panel as ActionPanel } from "./components/Panel";
import {
  Header,
  Navigation,
  Badges,
  Pagination,
  HeaderSkeleton,
  NavigationSkeleton,
  BadgesSkeleton,
  InfoBox,
  PaginationSkeleton,
} from "@/Patterns";
import { MapCashRegisters } from "./components/MapCashRegisters";
import { SkeletonPage } from "./[cash_registers_id]/desing/components/Skeleton";
import { PlanFree } from "@/subscriptionPlans";
import { Plus } from "lucide-react";
import { useAccount } from "@/hooks";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function Body() {
  const { cashRegisters, RefreshCashRegisters } = useCashRegisters();
  const { account } = useAccount();

  if (cashRegisters === undefined) {
    return (
      <div className="pt-3">
        <Header
          title="Cash Registers"
          back="/"
          action={
            <Button
              variant="secondary"
              className="flex gap-1"
              size="xs"
              asChild
            >
              <Link href={"cash_registers/create"}>
                <Plus className="w-4 h-4" />
                <span>Create</span>
              </Link>
            </Button>
          }
        />
        <Navigation
          buttons={[{ text: "All Boxes", href: "/cash_registers" }]}
          point={{ show: true, animation: true }}
        />
        <BadgesSkeleton />
        <PaginationSkeleton />
        <InfoBox loading>Gettings cash registers. Please wait</InfoBox>
      </div>
    );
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
    <div className="pt-3">
      <Header
        title="Cash Registers"
        back="/"
        action={
          <Button variant="secondary" className="flex gap-1" size="xs" asChild>
            <Link href={"cash_registers/create"}>
              <Plus className="w-4 h-4" />
              <span>Create</span>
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
      <Pagination
        refresh={RefreshCashRegisters}
        page={cashRegisters?.boxes?.page}
        results={cashRegisters?.boxes?.docs?.length}
        back={{ disabled: true }}
        next={{ disabled: true }}
      />
      <div className="flex flex-col gap-1">
        <MapCashRegisters cashRegisters={cashRegisters!} />
      </div>
    </div>
  );
}
