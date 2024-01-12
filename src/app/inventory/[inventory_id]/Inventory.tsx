import { ActionPanel } from "@/components/ActionPanel";
import { children } from "@/types";

interface PropsInventoryId extends children {
  params?: any;
  panel_title?: string;
  panel_description?: string;
  count_folder?: number;
}

export function Inventory({
  children,
  panel_description,
  panel_title,
  params,
  count_folder,
}: PropsInventoryId) {
  return (
    <>
      <ActionPanel
        title={panel_title}
        description={panel_description}
        keaworks={[
          { text: "Inventory" },
          { text: `Folders ${count_folder}` },
          { text: "Products 0" },
        ]}
        preferences={{
          buttonBack: {
            render: true,
            route: "/inventory",
            text: "Back to inventory",
          },
          buttonPrimary: {
            render: true,
            icon: "Settings",
            route: `/inventory/${params?.inventory_id}/configuration`,
          },
          buttonSecondary: {
            render: true,
            route: `/inventory/${params?.inventory_id}/folder/new`,
            text: "Create Folder",
          },
          iconTitle: {
            render: true,
            icon: "Box",
          },
          viewKeaworks: true,
        }}
      />
      {children}
    </>
  );
}
