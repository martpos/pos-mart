"use client";

import { Button, H3 } from "@/components";
import { useInventories, useInventory } from "@/contexts";
import { TextColor as tc } from "mart-next";
import { useRouter } from "next/navigation";

export function DeleteInventory() {
  const { deleteInventory } = useInventories();
  const { inventory } = useInventory();

  return (
    <section className="flex flex-col gap-5 w-full">
      <H3 className="w-full border-b text-red-500">Delete Inventory</H3>
      <div>
        <p className="text-sm text-muted-foreground">
          Proceed with caution, any action taken here cannot be reversible, once
          the inventory is deleted you will not be able to recover its contents.
          You can{" "}
          <span className="underline cursor-pointer text-red-500 underline-offset-4">
            {tc("delete inventory", "red")}
          </span>{" "}
          , or you can{" "}
          <span className="underline cursor-pointer text-red-500 underline-offset-4">
            {tc("delete the contents of the inventory", "red")}
          </span>
          , remember that these actions are permanent
        </p>
      </div>
      <Button
        onClick={() => {
          deleteInventory(inventory?.uuid!, "/inventory");
        }}
        className="w-fit"
        variant="destructive"
      >
        Delete...
      </Button>
    </section>
  );
}
