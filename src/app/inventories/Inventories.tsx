"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ActionPanel, ActionPanelSkeleton } from "@/components/ActionPanel";
import { ComponentValidator } from "@/components/ComponentValidator";
import { keaworksPanel, preferencesPanel } from "./config";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter, useSearchParams } from "next/navigation";
import { RefreshCcw } from "lucide-react";
import { GetAllFolders, GetAllProducts, useInventory } from "@/hooks";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Navbar from "./Navbar";
import { Skeleton } from "@/components/ui/skeleton";

export function Inventories() {
  const { inventories: data, Refresh } = useInventory();
  const { dataProducts } = GetAllProducts();
  const { dataFolders } = GetAllFolders();
  const condition = data !== undefined;
  const { push } = useRouter();
  const CountPage = data?.page ?? 1;

  const nextPage = () => {
    if (data === undefined) return;
    const count = CountPage + 1;
    push(`/inventories?inventory_page=${count}`);
  };

  const backPage = () => {
    if (data === undefined) return;
    const count = CountPage - 1;
    push(`/inventories?inventory_page=${count}`);
  };

  useEffect(() => {
    document.title = "Inventories - Mart";
  }, []);

  if (!data) {
    return (
      <div className="flex flex-col gap-3">
        <ActionPanel
          title="Inventories"
          description="Craft, refine, and expertly oversee your inventories."
          keaworks={[
            ...keaworksPanel(),
            { text: `Folders...` },
            { text: `Products...` },
          ]}
          preferences={preferencesPanel}
        />
        <Navbar
          className="px-3"
          funtionRefresh={Refresh}
          hrefButtonPrincipal={`/inventories/create_inventory`}
          placeholderInput="Search in this page"
          textButtonPrincipal="Create Inventory"
          textToolpitButtonPrincipal="Refresh Products"
        />
        <div className="flex flex-col gap-1 px-3">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => {
            return <Skeleton key={i} className="w-full h-[65px]" />;
          })}
        </div>
      </div>
    );
  }

  const { docs: inventories, totalDocs, page, totalPages } = data;

  const panel = (
    <ActionPanel
      title="Inventories"
      description="Craft, refine, and expertly oversee your inventories."
      keaworks={[
        ...keaworksPanel(totalDocs, page),
        { text: `Folders ${dataFolders?.totalDocs ?? "..."}` },
        { text: `Products ${dataProducts?.totalDocs ?? "..."}` },
      ]}
      preferences={preferencesPanel}
    />
  );

  const map_inventories = inventories?.map(
    ({ _id, name, uuid, description }) => {
      const nd = "No description";
      const textCardDescription = description === "" ? nd : description;
      return (
        <Link href={`/inventories/${uuid}`} key={_id}>
          <Card className="w-full h-[65px] cursor-pointer">
            <CardHeader className="p-2">
              <CardTitle className="flex flex-col">{name}</CardTitle>
              <CardDescription>{textCardDescription}</CardDescription>
            </CardHeader>
          </Card>
        </Link>
      );
    }
  );

  const elementCheck = (
    <div className="flex flex-col gap-3">
      {panel}
      <div className="px-3 flex flex-col gap-3">
        <Navbar
          funtionRefresh={Refresh}
          hrefButtonPrincipal={`/inventories/create_inventory`}
          placeholderInput="Search in this page"
          textButtonPrincipal="Create Inventory"
          textToolpitButtonPrincipal="Refresh Inventory"
        />
        <section className="flex flex-col gap-1 h-[686px]">
          {map_inventories}
        </section>
        <section className="items-center flex justify-between">
          <p className="text-neutral-500 text-sm">
            Page {page} of {totalPages}
          </p>
          <div className="flex gap-3 h-full items-center">
            <Button
              variant="outline"
              onClick={backPage}
              disabled={data?.page === 1}
            >
              Back
            </Button>
            <Button
              variant="outline"
              onClick={nextPage}
              disabled={data?.page! >= data?.totalPages!}
            >
              Next
            </Button>
          </div>
        </section>
      </div>
    </div>
  );

  return (
    <ComponentValidator
      condition={condition}
      elementCheck={elementCheck}
      elementFaild={<ActionPanelSkeleton />}
    />
  );
}
