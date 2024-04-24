/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useInventories } from "@/contexts";
import { InventoryCard, InventoryGrid } from "./inventory";
import { Render } from "@/components";
import { Loader2 } from "lucide-react";
import { HeaderInventories } from "./header-inventories";
import { useIntersectionObserver } from "usehooks-ts";
import { useEffect } from "react";
import { NoInventoriesCreated } from "./no-inventories";

export function InventoryMap() {
  const {
    inventories,
    ShowMoreInventories,
    loadingMoreInventories,
    thereInventoriesCreated,
    thereIsMoreInventoryToLoad,
  } = useInventories();
  const showMoreInventoriesObserver = useIntersectionObserver();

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
