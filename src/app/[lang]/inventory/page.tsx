import Link from "next/link";
import { Button, H2, P } from "@/components";
import { InventoryMap } from "./components/inventory-map";

export default function InventoryPage() {
  return (
    <>
      <header className="flex max-lg:flex-col sm:justify-between w-full gap-5">
        <div className="max-w-[700px]">
          <H2>Inventories</H2>
          <P>
            Save your products by creating an inventory or in one that you
            already have created, have better control and order of your
            products,{" "}
            <Link
              href={""}
              className="text-blue-500 hover:underline underline-offset-4 transition-colors"
            >
              Learn More.
            </Link>
          </P>
        </div>
        <div className="max-sm:w-full max-sm:flex-col flex gap-3">
          <Button className="max-[500px]:w-full">Create Inventory</Button>
          <Button className="max-[500px]:w-full">Assing Inventory</Button>
        </div>
      </header>
      <InventoryMap />
      {/* <NoInventories /> */}
    </>
  );
}
