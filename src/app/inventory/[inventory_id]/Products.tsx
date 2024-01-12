import { ScrollArea } from "@/components/ui/scroll-area";
import React from "react";

export function Products() {
  return (
    <div className="px-3 pt-3 w-full">
      <div className="w-full">
        <h2 className="text-2xl font-semibold pb-3">Products</h2>
      </div>
      <ScrollArea className="h-[300px]">
        <p className="w-full h-[300px] flex items-center justify-center text-neutral-500">
          No Products
        </p>
      </ScrollArea>
    </div>
  );
}
