"use client";
import { RenderInventories } from "@/app/inventory/render-inventories";
import { ActionPanel } from "@/components/ActionPanel";
import { LayoutPage } from "@/components/LayoutPage";
import { useInventory } from "@/hooks";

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
        title="Inventory"
        description="Create, edit and manage professionally."
        keaworks={[{ text: countInventory }]}
        preferences={{
          buttonBack: { render: true, route: "/", text: "Home" },
          buttonSecondary: {
            render: true,
            text: "Create Inventory",
            route: "/inventory/new",
          },
          iconTitle: { render: true, icon: "Box" },
          viewKeaworks: true,
        }}
      />
      <RenderInventories />
    </LayoutPage>
  );
}
