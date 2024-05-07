"use client";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useInventory, useInventoryFolders } from "@/contexts";
import { cn } from "@/models";
import { FoldersMap } from "./folders-map";
import { useRef } from "react";
import { useWindowSize } from "usehooks-ts";
import { Render } from "@/components";
import { FolderX } from "lucide-react";

export function ModalFolders({ children }: cn) {
  const refButtonClose = useRef<HTMLButtonElement | null>(null);
  const { inventory } = useInventory();
  const { width } = useWindowSize();
  const { dataFolders, folders } = useInventoryFolders();

  return (
    <Render condition={width >= 768}>
      <Dialog>
        <DialogTrigger asChild>{children}</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Select a folder</DialogTitle>
            <DialogDescription>
              All these folders belong to the{" "}
              <span className="font-semibold">{inventory?.name}</span> inventory
            </DialogDescription>
          </DialogHeader>
          <Render condition={dataFolders?.folders.totalDocs === 0}>
            <div className="flex flex-col w-full justify-center items-center h-[150px]">
              <FolderX className="stroke-[0.5px] w-10 h-10 text-neutral-500" />
              <span className="text-sm text-neutral-500">No Folders</span>
            </div>
          </Render>
          <Render condition={dataFolders?.folders.totalDocs !== 0}>
            <div className="w-full h-[400px] flex flex-col overflow-scroll">
              <FoldersMap
                folders={folders}
                onClick={() => {
                  if (refButtonClose.current) {
                    refButtonClose.current.click();
                  }
                }}
              />
            </div>
          </Render>
          <DialogClose className="hidden" ref={refButtonClose}>
            Close
          </DialogClose>
        </DialogContent>
      </Dialog>
    </Render>
  );
}
