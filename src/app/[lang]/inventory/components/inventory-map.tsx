"use client";

import { useInventories } from "@/contexts";
import { InventoryCard, InventoryGrid } from "./inventory";
import { Button, H2, LoadingComponent } from "@/components";
import { ArrowDown, Loader2, Search } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components";
import { LoadingText } from "@/utilities";
import { useEffect, useRef } from "react";

export function InventoryMap() {
  const { inventories, ShowMoreInventories, loadingMoreInventories } =
    useInventories();

  const loadingInventories =
    loadingMoreInventories || inventories === undefined;

  return (
    <div className="w-full flex flex-col gap-3">
      <div className="flex flex-col z-10 py-3 gap-3 bg-background w-full sticky top-16">
        <H2>Your Inventories</H2>
        <div className="flex max-md:flex-col w-full gap-3 items-center">
          <Tabs
            onValueChange={(e) => {
              console.log(e);
            }}
            className="max-md:w-full"
            defaultValue="inventories"
          >
            <TabsList className="w-full border">
              <TabsTrigger
                className="w-full cursor-not-allowed"
                disabled
                value="folders"
              >
                Folders
              </TabsTrigger>
              <TabsTrigger className="w-full" value="inventories">
                Inventories
              </TabsTrigger>
              <TabsTrigger
                className="w-full cursor-not-allowed"
                disabled
                value="products"
              >
                Products
              </TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="flex items-center w-full justify-between gap-3">
            <div className="flex h-9 w-full rounded-lg border border-input bg-transparent text-sm overflow-hidden transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50">
              <span className="w-10 flex items-center justify-center h-full">
                <Search className="w-5 h-5 stroke-[1.5px] opacity-70" />
              </span>
              <input
                placeholder="Search an inventory"
                className="w-full h-full bg-transparent placeholder:text-muted-foreground focus:outline-none"
              />
            </div>
            <Button variant="outline" className="flex items-center gap-1">
              <span>Sort</span>
              <ArrowDown className="icon" />
            </Button>
            <Button variant="outline">Export</Button>
          </div>
        </div>
      </div>
      <LoadingComponent isLoading={inventories === undefined}>
        <div className="w-full flex flex-col border rounded-lg overflow-hidden">
          {inventories?.docs?.map((doc, i, arr) => {
            return (
              <InventoryGrid
                key={doc.uuid}
                index={i}
                className={i !== arr.length - 1 ? "border-b" : ""}
                {...doc}
              />
            );
          })}
          {inventories?.docs?.map((doc, i, arr) => {
            return (
              <InventoryCard
                index={i}
                className={i !== arr.length - 1 ? "border-b" : ""}
                key={doc.uuid}
                {...doc}
              />
            );
          })}
        </div>
      </LoadingComponent>
      <div className="w-full">
        <Button
          variant="ghost"
          disabled={loadingInventories}
          onClick={() => {
            if (inventories !== undefined) {
              ShowMoreInventories();
            }
          }}
          className="w-full flex gap-1 items-center"
        >
          <LoadingComponent
            loading={<Loader2 className="icon animate-spin" />}
            isLoading={loadingInventories}
          />
          {LoadingText(loadingInventories, "Show More", "Loading Inventories")}
        </Button>
        <div id="smi" />
      </div>
    </div>
  );
}
