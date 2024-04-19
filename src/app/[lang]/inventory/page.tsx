"use client";

import Link from "next/link";
import { Separator } from "@/components";
import { InventoryMap } from "./components/inventory-map";
import { useInventories } from "@/contexts";
import { HeadingWrapper } from "mart-next";
import { CardNewInventory } from "./components";
import { CardsData } from "./components/cards-data";

export default function InventoryPage() {
  const { inventories } = useInventories();
  return (
    <div className="flex w-full justify-center">
      <div className="w-full flex-col flex max-w-[1250px]">
        <HeadingWrapper
          title="Warehouse"
          description={
            <>
              Within the warehouse you can store your inventory, in which you
              will have your products. Within your inventory you will be able to
              have better control of your products, giving them order and easy
              access.{" "}
              <Link
                href={""}
                className="text-blue-500 hover:underline underline-offset-4 transition-colors"
              >
                Learn More.
              </Link>
            </>
          }
        />
        <Separator />
        <div className="flex gap-10 flex-col w-full py-10">
          <div className="flex max-md:flex-col gap-5">
            <CardNewInventory />
            <CardsData />
          </div>
          <InventoryMap />
        </div>
      </div>
    </div>
  );
}
