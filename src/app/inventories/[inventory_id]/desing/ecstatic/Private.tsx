import Link from "next/link";
import { ActionPanel } from "../../../../../components/ActionPanel";
import { Button } from "../../../../../components/ui/button";

export function Private() {
  return (
    <div>
      <ActionPanel
        title="Private Inventory"
        description="You do not have the required authorization to view this inventory"
        preferences={{
          buttonBack: {
            render: true,
            text: "My Inventories",
            route: "/inventories",
          },
          viewKeaworks: true,
        }}
        keaworks={[
          { text: "Error", variant: "destructive" },
          { text: "without authorization", variant: "destructive" },
          { text: "401", variant: "destructive" },
        ]}
      />
      <section className="w-full gap-3 flex items-center h-[60dvh] justify-center flex-col px-3">
        <h2 className="text-5xl font-bold">401</h2>
        <p className="w-full max-w-[700px] text-center">
          You are not authorized to access this inventory. All inventories are
          private and only the owner has permission to view them. Please verify
          that you are trying to access the correct inventory and make sure you
          have the necessary permissions.
        </p>
        <Button variant="secondary" asChild>
          <Link href="/inventories">My Inventories</Link>
        </Button>
      </section>
    </div>
  );
}
