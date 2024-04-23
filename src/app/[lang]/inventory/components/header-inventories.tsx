"use client";

import { Button, H2, Render, Tabs, TabsList, TabsTrigger } from "@/components";
import { Counter, useClientRect } from "mart-next";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { RefreshCcw, Search } from "lucide-react";
import { ModalCreateInventory } from "./modal-create-inventory";
import { useInventories } from "@/contexts";
import { useDocumentTitle } from "usehooks-ts";

export function HeaderInventories() {
  const containerHeaderRef = useRef<HTMLDivElement | null>(null);
  const titleHeaderRef = useRef<HTMLDivElement | null>(null);
  const rectHeaderInventories = useClientRect(containerHeaderRef);
  const isTop64 = rectHeaderInventories?.top! === 64;
  const { inventories, refreshsInventories, isRefrehsInventories } =
    useInventories();
  const [documentTitle, setDocumentTitle] = useState("Warehouse | POS - Mart");
  useDocumentTitle(documentTitle);

  useEffect(() => {
    if (isTop64) {
      setDocumentTitle("Inventories | POS - Mart");
    } else {
      setDocumentTitle("Warehouse | POS - Mart");
    }
  }, [isTop64]);

  return (
    <div
      ref={containerHeaderRef}
      className={`flex flex-col z-10 py-2 gap-3 bg-background w-full sticky top-16 ${isTop64 ? "border-b" : ""} `}
    >
      <div className="flex gap-1 items-center">
        <h2
          className="cursor-pointer"
          onClick={() => {
            if (!isTop64) {
              titleHeaderRef.current?.scrollIntoView({ behavior: "smooth" });
            }
          }}
          ref={titleHeaderRef}
        >
          Inventories
        </h2>
        <span
          className={`text-base transition-all ${isTop64 ? "" : "opacity-0"}`}
        >
          <Counter value={inventories?.docs?.length ?? 0} />/
          {inventories?.totalDocs ?? 0}
        </span>
      </div>
      <div className="flex max-md:flex-col-reverse w-full gap-3 items-center">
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
          <Button
            onClick={refreshsInventories}
            variant="outline"
            className="w-fit px-[9px]"
          >
            <RefreshCcw
              className={`icon ${isRefrehsInventories ? "animate-spin" : ""}`}
            />
          </Button>
        </div>
        <div className="flex max-md:w-full transition-all items-center gap-3">
          <Tabs className="max-md:w-full" defaultValue="inventories">
            <TabsList className="w-full rounded-md border">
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
          <Render condition={isTop64}>
            <motion.div animate={{ opacity: 1 }} initial={{ opacity: 0 }}>
              <ModalCreateInventory />
            </motion.div>
          </Render>
        </div>
      </div>
    </div>
  );
}
