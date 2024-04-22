/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useInventories } from "@/contexts";
import { InventoryCard, InventoryGrid } from "./inventory";
import { Button, LoadingComponent } from "@/components";
import { Loader2 } from "lucide-react";
import { LoadingText } from "@/utilities";
import { HeaderInventories } from "./header-inventories";
import { useIntersectionObserver } from "usehooks-ts";
import { useEffect, useState } from "react";
import { NoInventoriesCreated } from "./no-inventories";

export function InventoryMap() {
  const { inventories, ShowMoreInventories, loadingMoreInventories } =
    useInventories();
  const { ref, entry } = useIntersectionObserver();
  const [thereInventoriesCreated, setThereInventoriesCreated] = useState(false);

  useEffect(() => {
    if (entry?.isIntersecting) {
      ShowMoreInventories();
    }
  }, [entry]);

  useEffect(() => {
    setThereInventoriesCreated(inventories?.totalDocs === 0);
  }, [inventories]);

  const loadingInventories =
    loadingMoreInventories || inventories === undefined;

  return (
    <div className="w-full flex flex-col gap-3">
      <HeaderInventories />
      {!thereInventoriesCreated ? (
        <LoadingComponent
          isLoading={inventories === undefined}
          loading={
            <div className="w-full h-screen flex justify-center items-center">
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
          <div className="w-full py-5">
            <Button
              ref={ref}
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
              {LoadingText(loadingInventories, "Show More", "")}
            </Button>
          </div>
        </LoadingComponent>
      ) : (
        <NoInventoriesCreated />
      )}
    </div>
  );
}
