"use client";

import { Button } from "@/components";
import { useInventoryFolders } from "@/contexts";
import { useOpenFolder } from "../../context/seleted-folder";

export function ActionsInventory() {
  const { closeAFolder } = useOpenFolder();
  const { dataFolders } = useInventoryFolders();
  const className = "flex items-center w-full";

  return (
    <div className="w-full flex flex-col">
      <Button onClick={closeAFolder} className={className} variant="secondary">
        Folders {dataFolders?.folders.totalDocs ?? ""}
      </Button>
    </div>
  );
}
