"use client";

import { Render } from "@/components";
import { useInventoryFolders } from "@/contexts";
import { Folder } from "../../components";

export function name() {}

export function AllFoldersInventory() {
  name();
  const { dataFolders, folders } = useInventoryFolders();

  return (
    <div className="flex flex-col gap-1 w-full">
      <span className="text-sm font-medium">
        All Folders{" "}
        {dataFolders?.folders.totalDocs !== 0
          ? dataFolders?.folders.totalDocs
          : ""}
      </span>
      <Render condition={dataFolders?.folders.totalDocs === 0}>
        <span className="border rounded-md border-dashed flex items-center justify-center text-sm text-neutral-500 p-5">
          You still do not have folders created in this inventory
        </span>
      </Render>
      {folders?.map((folder) => <Folder key={folder.uuid} {...folder} />)}
    </div>
  );
}
