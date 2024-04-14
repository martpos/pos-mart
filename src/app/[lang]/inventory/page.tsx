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
  Header,
  Input,
  Label,
  Progress,
  Separator,
} from "@/components";
import { InventoryMap } from "./components/inventory-map";
import { calculatePercentage } from "@/utilities";
import { useState } from "react";

interface Props {
  name: string;
  value: number;
  description: string | number;
  progress: number;
}

export function DataCard({ name, description, progress, value }: Props) {
  return (
    <div className="border w-full p-3 rounded-md bg-background">
      <span className="text-base text-muted-foreground">{name}</span>
      <p className="text-3xl h-8 max-md:text-2xl font-black tracking-tighter">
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
  return (
    <div className="flex w-full justify-center">
      <div className="w-full flex-col flex max-w-[1250px]">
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
        <div className="flex gap-10 flex-col w-full py-5">
          <div className="flex max-md:flex-col gap-5">
            <div className="inset-0 h-full w-full bg-[linear-gradient(to_right,#80808020_1px,transparent_1px),linear-gradient(to_bottom,#80808020_1px,transparent_1px)] bg-[size:40px_40px] hover:bg-[size:42px_42px] transition-all bg-center">
              <div className=" max-md:py-10 h-full flex items-center justify-center gap-2 flex-col w-full p-3">
                <span className="text-2xl font-medium first-letter:font-bold first-letter:text-3xl w-full text-center">
                  + New Inventory
                </span>
                <p className="text-muted-foreground px-3">
                  Create an inventory to store your products
                </p>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      onClick={() => {
                        setfirst(first + 1);
                      }}
                    >
                      Create Inventory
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
            </div>

            <div className="flex md:flex-col w-full gap-5">
              <div className="flex w-full gap-5">
                <DataCard
                  name="Inventories"
                  value={3000}
                  description={"3000 of 5000"}
                  progress={calculatePercentage(3000, 5000)}
                />
                <DataCard
                  name="Folders"
                  value={first}
                  description={`${first} of 3000`}
                  progress={calculatePercentage(first, 3000)}
                />
              </div>
              <div className="w-[100%] max-md:w-[50%]">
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

// inventarios
// total folders
// total products
// publicos
