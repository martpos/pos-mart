/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { Render } from "@/components";
import { useInventories } from "@/contexts";
import { useSearchInventory } from "@/contexts/inventory/searchInventory.context";
import { Loader, Loader2, SearchX } from "lucide-react";
import { CardInventory } from "./card-inventory";
import { NoInventoriesCreated } from "./no-inventories";

export function InventoryMap() {
  const { inventories, thereInventoriesCreated, thereIsMoreInventoryToLoad } =
    useInventories();
  const { resultsInventory, isSearchInventory } = useSearchInventory();

  const inventoriesRender = isSearchInventory
    ? []
    : resultsInventory ?? inventories?.docs;

  return (
    <div className="w-full flex flex-col pb-5">
      <Render
        condition={!thereInventoriesCreated}
        failed={<NoInventoriesCreated />}
      >
        <Render
          condition={inventories !== undefined}
          failed={
            <div className="w-full h-[300px] flex justify-center items-center">
              <Loader2 className="stroke-1 animate-spin" />
            </div>
          }
        >
          <Render condition={resultsInventory?.length === 0}>
            <div className="w-full flex-col gap-1 px-5 h-[300px] flex items-center justify-center">
              <SearchX className="icon" />
              <span className="text-sm text-neutral-500">Without results</span>
            </div>
          </Render>
          <Render condition={isSearchInventory}>
            <div className="w-full flex-col gap-1 px-5 h-[300px] flex items-center justify-center">
              <Loader className="icon animate-spin" />
              <span className="text-sm text-neutral-500">
                Searching inventories
              </span>
            </div>
          </Render>
          <Render condition={inventoriesRender?.length !== 0}>
            <div className="w-full flex flex-col border rounded-lg overflow-hidden">
              {inventoriesRender?.map((doc, i, arr) => {
                return (
                  <CardInventory
                    key={doc.uuid}
                    index={i}
                    className={i !== arr.length - 1 ? "border-b" : ""}
                    {...doc}
                  />
                );
              })}
            </div>
          </Render>
          <Render condition={thereIsMoreInventoryToLoad}></Render>
        </Render>
      </Render>
    </div>
  );
}
