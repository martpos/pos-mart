"use client";

import { useInventories } from "@/contexts";
import { InventoryCard, InventoryGrid } from "./inventory";
import { Button, LoadingComponent } from "@/components";
import { Loader2 } from "lucide-react";
import { LoadingText } from "@/utilities";
import { HeaderInventories } from "./header-inventories";

export function InventoryMap() {
  const { inventories, ShowMoreInventories, loadingMoreInventories } =
    useInventories();

  const loadingInventories =
    loadingMoreInventories || inventories === undefined;

  return (
    <div className="w-full flex flex-col gap-3">
      <HeaderInventories />
      <LoadingComponent
        isLoading={inventories === undefined}
        loading={
          <div className="w-full h-48 border rounded-lg flex flex-col gap-1 justify-center items-center">
            <Loader2 className="icon animate-spin" />
            <span className="text-sm text-neutral-500">
              Loading Inventories
            </span>
          </div>
        }
      >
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
            {LoadingText(
              loadingInventories,
              "Show More",
              "Loading Inventories"
            )}
          </Button>
        </div>
      </LoadingComponent>
    </div>
  );
}
