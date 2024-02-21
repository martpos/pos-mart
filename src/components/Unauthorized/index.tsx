import { ActionPanel } from "../ActionPanel";

export function UnauthorizedInventory() {
  return (
    <>
      <ActionPanel
        title="Inventory Unauthorized"
        description="401:You are not authorized to access this inventory."
        keaworks={[
          { text: "Private", variant: "default" },
          { text: "Unauthorized", variant: "default" },
          { text: "Error", variant: "destructive" },
        ]}
        preferences={{
          buttonBack: {
            render: true,
            route: "/inventory",
          },
          viewKeaworks: true,
        }}
      />
      <div className="w-full flex items-center h-[70dvh] justify-center flex-col px-3">
        <span className="text-5xl font-bold">401</span>
        <p className="pt-7 w-full text-center">
          You are not authorized to access this inventory. All inventories are
          private and only the owner has permission to view them. Please verify
          that you are trying to access the correct inventory and make sure you
          have the necessary permissions.
        </p>
      </div>
    </>
  );
}
