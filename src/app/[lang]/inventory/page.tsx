"use client";

import Link from "next/link";
import {
  Button,
  Counter,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  H3,
  Header,
  Input,
  Label,
  Progress,
  Separator,
} from "@/components";
import { InventoryMap } from "./components/inventory-map";
import { calculatePercentage } from "@/utilities";
import { useState } from "react";
import { useInventories } from "@/contexts";
import { HeadingWrapper } from "mart-next";

interface Props {
  name: string;
  value: number;
  description: string | number;
  progress: number;
}

export function DataCard({ name, description, progress, value }: Props) {
  return (
    <div className="border w-full min-w-[150px] p-3 rounded-md bg-background">
      <span className="text-base text-muted-foreground">{name}</span>
      <p className="text-3xl h-8 font-bold tracking-tighter">
        <Counter value={value} />
      </p>
      <span className="text-xs text-muted-foreground">{description}</span>
      <div className="flex gap-1 items-center">
        <Progress value={progress >= 100 ? 100 : progress} />
        <span className="text-xs text-muted-foreground">
          {progress.toFixed()}%
        </span>
      </div>
    </div>
  );
}

export default function InventoryPage() {
  const [first, setfirst] = useState(2000);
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
        <Header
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
            <div className="border bg-background rounded-lg h-full gap-1 flex flex-col justify-start md:justify-center md:items-center w-full p-5">
              <H3>New Inventory</H3>
              <p className="text-sm md:text-center max-w-[400px] text-muted-foreground">
                Create a new inventory, to add more products, or add your
                products to an already created inventory
              </p>
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    className="w-fit"
                    onClick={() => {
                      setfirst(first + 1);
                    }}
                  >
                    Create New Inventory
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>New Inventory</DialogTitle>
                    <DialogDescription>
                      A new inventory can help you store new products, have
                      better order and expand your possibilities
                    </DialogDescription>
                  </DialogHeader>
                  <form className="flex flex-col gap-10">
                    <div className="flex flex-col gap-3">
                      <div>
                        <Label>Name</Label>
                        <Input placeholder="Enter a precise and descriptive name" />
                      </div>
                      <div>
                        <Label>Description</Label>
                        <Input placeholder="Describe your inventory" />
                      </div>
                    </div>
                    <div className="flex gap-3 w-full justify-between">
                      <DialogClose asChild>
                        <Button
                          className="w-full"
                          type="button"
                          variant="outline"
                        >
                          Cancel
                        </Button>
                      </DialogClose>
                      <Button
                        className="w-full cursor-not-allowed"
                        type="button"
                      >
                        Create
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
            <div className="flex flex-col w-full gap-5">
              <div className="flex w-full gap-5">
                <DataCard
                  name="Inventories"
                  value={inventories?.totalDocs ?? 0}
                  description={`${inventories?.totalDocs ?? 0} of 5000`}
                  progress={calculatePercentage(
                    inventories?.totalDocs ?? 0,
                    5000
                  )}
                />
                <DataCard
                  name="Folders"
                  value={first}
                  description={`${first} of 3000`}
                  progress={calculatePercentage(first, 3000)}
                />
              </div>
              <div className="w-full">
                <DataCard
                  name="Products"
                  value={14413}
                  description={"14413 of 180000"}
                  progress={calculatePercentage(14413, 18000)}
                />
              </div>
            </div>
          </div>
          <InventoryMap />
        </div>
      </div>
    </div>
  );
}
