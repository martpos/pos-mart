"use client";
import { RenderInventories } from "@/app/inventory/render-inventories";
import { ActionPanel } from "@/components/ActionPanel";
import { LayoutPage } from "@/components/LayoutPage";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useInventory } from "@/hooks";
import { AlertCircle } from "lucide-react";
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
      <div className="p-3 pb-0">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Info</AlertTitle>
          <AlertDescription>
            This segment will be removed soon. Some features may not work in
            this version. We recommend you see the new presentation.
            <div className="pt-3">
              <Button variant="secondary" size="sm" asChild>
                <Link href="/inventories">New Presentation</Link>
              </Button>
            </div>
          </AlertDescription>
        </Alert>
      </div>
      <ActionPanel
        title="Inventories"
        description="Create, edit and manage professionally."
        keaworks={[
          { text: "Invetories", variant: "default" },
          { text: countInventory },
        ]}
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
