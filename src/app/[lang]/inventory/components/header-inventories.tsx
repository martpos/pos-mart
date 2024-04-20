"use client";

import { Button, H2, Tabs, TabsList, TabsTrigger } from "@/components";
import { useClientRect } from "mart-next";
import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Search } from "lucide-react";
import { ModalCreateInventory } from "./modal-create-inventory";

export function HeaderInventories() {
  const ref = useRef<HTMLDivElement | null>(null);
  const rectHeaderInventories = useClientRect(ref);
  const isTop64 = rectHeaderInventories?.top! === 64;

  return (
    <div
      ref={ref}
      className={`flex flex-col z-10 py-3 gap-3 bg-background w-full sticky top-16 ${isTop64 ? "border-b" : ""} `}
    >
      <H2>Inventories</H2>
      <div className="flex max-md:flex-col w-full gap-3 items-center">
        <div className="flex max-md:w-full transition-all items-center gap-3">
          <Tabs className="max-md:w-full sm:order-2" defaultValue="inventories">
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
          {isTop64 ? (
            <motion.div
              className="sm:order-1"
              animate={{ opacity: 1, scale: 1 }}
              initial={{ opacity: 0, scale: 0 }}
            >
              <ModalCreateInventory />
            </motion.div>
          ) : (
            ""
          )}
        </div>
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
  );
}
