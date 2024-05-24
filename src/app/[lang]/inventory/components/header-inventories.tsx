"use client";

import { Button, H2, InputSearch, Render } from "@/components";
import { useInventories } from "@/contexts";
import { documentTitleString } from "@/utilities";
import { Loader, RotateCw } from "lucide-react";
import { useDocumentTitle } from "usehooks-ts";
import { ModalCreateInventory } from "./modal-create-inventory";
import { useSearchInventory } from "@/contexts/inventory/searchInventory.context";

export function HeaderInventories() {
  const { inventories, refreshsInventories, isRefrehsInventories } =
    useInventories();
  useDocumentTitle(documentTitleString([{ text: "Inventories" }]));
  const {
    searchInventory,
    setSearchValueInventory,
    clearSearchInventory,
    isSearchInventory,
  } = useSearchInventory();

  return (
    <div
      className={`flex flex-col z-10 py-3 gap-3 bg-background w-full sticky top-0`}
    >
      <div className={`flex gap-1 items-center`}>
        <H2>Inventories</H2>
        <span className={`text-base transition-all`}>
          {inventories?.docs?.length ?? 0}/{inventories?.totalDocs ?? 0}
        </span>
      </div>
      <div className="flex w-full gap-2 items-center">
        <ModalCreateInventory />
        <InputSearch
          onSubmit={searchInventory}
          onChange={(search) => setSearchValueInventory(search)}
          clear={clearSearchInventory}
          name="searchInventory"
          placeholder="Search an inventory"
          isSearch={isSearchInventory}
        />
        <Button
          onClick={refreshsInventories}
          variant="secondary"
          className="border flex gap-1 max-sm:px-[10px] items-center"
        >
          <Render
            condition={isRefrehsInventories}
            failed={
              <RotateCw
                className={`icon ${isRefrehsInventories ? "animate-spin" : ""}`}
              />
            }
          >
            <Loader className="icon animate-spin" />
          </Render>
          <span className="max-sm:hidden">Refresh</span>
        </Button>
      </div>
    </div>
  );
}
