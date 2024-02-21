import { ActionPanel } from "@/components/ActionPanel";
import { children } from "@/types";

interface PropsInventoryId extends children {
  params?: any;
  panel_title?: string;
  panel_description?: string;
  count_folder?: number;
  count_inventory?: number;
}

export function Inventory({
  children,
  panel_description,
  panel_title,
  params,
  count_folder,
  count_inventory,
}: PropsInventoryId) {
  return (
    <>
      <ActionPanel
        title={panel_title}
        description={panel_description}
        keaworks={[
          { text: "Inventory", variant: "default" },
          { text: `Folders ${count_folder}` },
          { text: `Products ${count_inventory}` },
        ]}
        preferences={{
          buttonBack: {
            render: true,
            route: "/inventory",
            text: "Back to inventories",
          },
          buttonPrimary: {
            render: true,
            icon: "Settings",
            route: `/inventory/${params?.inventory_id}/configuration`,
          },
          viewKeaworks: true,
        }}
      />
      {children}
    </>
  );
}
