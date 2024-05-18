"use client";

import { Button, Render } from "@/components";
import { useInventoryFolders } from "@/contexts";
import { useOpenFolder } from "../../context/seleted-folder";

export function ActionsInventory() {
  const { closeAFolder, isOpen } = useOpenFolder();
  const { dataFolders } = useInventoryFolders();
  const className = "flex items-center w-full";

  return (
    <div className="w-full flex flex-col">
      <Button onClick={closeAFolder} className={className} variant="secondary">
        <Render
          condition={isOpen}
          failed={<span>Folders {dataFolders?.folders.totalDocs ?? ""}</span>}
        >
          <span>See all folders</span>
        </Render>
      </Button>
    </div>
  );
}
