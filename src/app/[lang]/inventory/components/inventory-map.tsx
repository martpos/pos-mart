/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useInventories } from "@/contexts";
import { InventoryCard, InventoryGrid } from "./inventory";
import { Render } from "@/components";
import { Loader, Loader2, SearchX } from "lucide-react";
import { HeaderInventories } from "./header-inventories";
import { useIntersectionObserver } from "usehooks-ts";
import { useEffect } from "react";
import { NoInventoriesCreated } from "./no-inventories";
import { useSearchInventory } from "@/contexts/inventory/searchInventory.context";

export function InventoryMap() {
  const {
    inventories,
    ShowMoreInventories,
    loadingMoreInventories,
    thereInventoriesCreated,
    thereIsMoreInventoryToLoad,
  } = useInventories();
  const showMoreInventoriesObserver = useIntersectionObserver();
  const { resultsInventory, isSearchInventory } = useSearchInventory();

  const inventoriesRender = isSearchInventory
    ? []
    : resultsInventory ?? inventories?.docs;

  useEffect(() => {
    if (showMoreInventoriesObserver.entry?.isIntersecting) {
      ShowMoreInventories();
    }
  }, [showMoreInventoriesObserver.entry]);

  const loadingInventories =
    loadingMoreInventories || inventories === undefined;

  return (
    <div className="w-full flex flex-col pb-10">
      <HeaderInventories />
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
                  <InventoryGrid
                    key={doc.uuid}
                    index={i}
                    className={i !== arr.length - 1 ? "border-b" : ""}
                    {...doc}
                  />
                );
              })}
              {inventoriesRender?.map((doc, i, arr) => {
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
          </Render>
          <Render condition={thereIsMoreInventoryToLoad}>
            <div
              ref={showMoreInventoriesObserver.ref}
              className="w-full h-9 py-5"
            >
              <Render condition={loadingInventories}>
                <div className="flex flex-col items-center justify-center">
                  <Loader2 className="icon animate-spin" />
                </div>
              </Render>
            </div>
          </Render>
        </Render>
      </Render>
    </div>
  );
}
