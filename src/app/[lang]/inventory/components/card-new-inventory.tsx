import { H3 } from "@/components";
import React from "react";
import { ModalCreateInventory } from "./modal-create-inventory";

export function CardNewInventory() {
  return (
    <div className="border max-md:hidden bg-background rounded-lg h-full gap-1 flex flex-col justify-start md:justify-center md:items-center w-[40%] p-5">
      <H3>New Inventory</H3>
      <p className="text-sm md:text-center max-w-[400px] text-muted-foreground">
        Create a new inventory, to add more products, or add your products to an
        already created inventory
      </p>
      <ModalCreateInventory />
    </div>
  );
}
