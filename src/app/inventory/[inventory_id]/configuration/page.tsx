"use client";

import { ActionPanel } from "@/components/ActionPanel";
import { LayoutPage } from "@/components/LayoutPage";
import { Separator } from "@/components/ui/separator";
import { FetchingInventoryById } from "@/hooks";
import { FormEditInventory } from "./form";
import { SectionDeleted } from "@/components/Sections";

export default function ConfigurationInventory({ params }: any) {
  const { inventory, loadingInventory } = FetchingInventoryById();

  const loadingName = loadingInventory
    ? "Inventory"
    : inventory?.name === ""
    ? "No Name"
    : inventory?.name;

  return (
    <LayoutPage>
      <ActionPanel
        title="Inventory Configuration"
        description="Make the required configurations in the inventory."
        keaworks={[{ text: loadingName }]}
        preferences={{
          buttonBack: {
            render: true,
            route: `/inventory/${params.inventory_id}`,
            text: `Back to ${inventory?.name}`,
          },
          viewKeaworks: true,
        }}
      />
      <FormEditInventory inventory={inventory} />
      <Separator />
      <SectionDeleted
        title="Deleted Inventory: This action is irreversible. By deleting this
          inventory, you will not You will be able to recover its content once
          it has been deleted."
        textButton="Delete Inventory"
      />
    </LayoutPage>
  );
}
