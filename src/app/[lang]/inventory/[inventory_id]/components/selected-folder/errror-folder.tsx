"use client";

import { useFolder } from "@/contexts";
import { BreadcrumbInventory } from "./breadcrumb-inventory";

export function ErrorFolder() {
  const { dataFolder } = useFolder();

  return (
    <div className="sticky flex flex-col gap-5 h-[500px] py-5 top-16 w-full">
      <BreadcrumbInventory />
      <span className="text-sm w-full px-10 py-5 border border-dotted text-center rounded-md text-neutral-500">
        {dataFolder?.message}
      </span>
    </div>
  );
}
