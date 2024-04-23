import Link from "next/link";
import { Separator } from "@/components";
import { InventoryMap } from "./components/inventory-map";
import { HeadingWrapper } from "mart-next";
import { CardNewInventory, ModalCreateInventory } from "./components";
import { CardsData } from "./components/cards-data";

export default function InventoryPage() {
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
          buttons={<ModalCreateInventory />}
        />
        <Separator />
        <div className="flex gap-5 flex-col w-full py-5">
          <div className="flex max-md:flex-col gap-5">
            <CardsData />
          </div>
          <InventoryMap />
        </div>
      </div>
    </div>
  );
}
