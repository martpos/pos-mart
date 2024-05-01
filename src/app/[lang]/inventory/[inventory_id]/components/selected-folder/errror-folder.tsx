"use client";

import { useFolder } from "@/contexts";
import { BreadcrumbInventory } from "./breadcrumb-inventory";
import { Button } from "@/components";
import { useOpenFolder } from "../../context/seleted-folder";

export function ErrorFolder() {
  const { dataFolder } = useFolder();
  const { closeAFolder } = useOpenFolder();

  return (
    <div className="sticky flex flex-col gap-5 h-[500px] py-5 top-16 w-full">
      <BreadcrumbInventory />
      <span className="text-sm flex flex-col gap-2 items-center w-full px-10 py-5 border border-dotted text-center rounded-md text-neutral-500">
        {dataFolder?.message}
        <Button onClick={closeAFolder} variant="secondary" className="border">
          My Folders
        </Button>
      </span>
    </div>
  );
}
