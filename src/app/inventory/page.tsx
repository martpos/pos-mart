"use client";
import { RenderInventories } from "@/app/inventory/render-inventories";
import { ActionPanel } from "@/components/ActionPanel";
import { LayoutPage } from "@/components/LayoutPage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useInventory } from "@/hooks";
import Link from "next/link";

export default function InventoriesPage() {
  const { inventories, loadingInventory } = useInventory();

  const count =
    inventories?.totalDocs === 0
      ? "No Inventories"
      : `Total ${inventories?.totalDocs}`;

  const countInventory = !loadingInventory ? "Loading inventories..." : count;

  return (
    <LayoutPage>
      <ActionPanel
        title="Inventories"
        description="Create, edit and manage professionally."
        keaworks={[{ text: countInventory }]}
        preferences={{
          buttonBack: { render: true, route: "/", text: "Home" },
          iconTitle: { render: true, icon: "SquareStack" },
          viewKeaworks: true,
        }}
      />
      <div className="px-3 flex gap-3">
        <Input placeholder="Search" />
        <Button asChild>
          <Link href={"/inventory/new"}>Create Inventory</Link>
        </Button>
      </div>
      <RenderInventories />
      <div className="h-[50px] items-center p-3 flex justify-between">
        <p className="text-neutral-500 text-sm">
          Page {inventories?.page} of {inventories?.totalPages}
        </p>
        <div className="flex gap-3 h-full items-center">
          <Button
            disabled={inventories?.page === 1}
            variant="outline"
            size="sm"
          >
            Back
          </Button>
          <Button variant="outline" size="sm">
            Next
          </Button>
        </div>
      </div>
    </LayoutPage>
  );
}
