"use client";

import { Button, Render } from "@/components";
import { useFolder, useInventoryFolders } from "@/contexts";
import { ArrowRight, Folder, FolderOpen } from "lucide-react";
import { useOpenFolder } from "../context/seleted-folder";

interface Props {
  onClick?: () => void;
  layout?: "grid" | "rows";
}

export function FoldersMap({ onClick, layout = "rows" }: Props) {
  const { folders } = useInventoryFolders();
  const { folder } = useFolder();
  const { openFolder, openAFolder, closeAFolder, isOpen } = useOpenFolder();

  if (layout === "rows") {
    return folders?.map(({ uuid, name }) => {
      return (
        <Button
          disabled={folder === undefined}
          onClick={() => {
            onClick && onClick();
            if (openFolder === uuid) {
              if (isOpen) closeAFolder();
              else openAFolder(uuid);
              return;
            }
            openAFolder(uuid);
          }}
          key={uuid}
          variant="ghost"
          className="flex w-full items-center px-2 justify-start gap-1"
        >
          <Render
            condition={openFolder === uuid}
            failed={
              <Folder className="icon fill-yellow-500/50 text-yellow-500 dark:text-yellow-300 dark:fill-yellow-500" />
            }
          >
            <ArrowRight className="icon" />
          </Render>
          <span>{name}</span>
        </Button>
      );
    });
  }

  if (layout === "grid") {
    return (
      <div className="flex justify-start w-full flex-wrap gap-3">
        {folders?.map(({ uuid, name }) => {
          return (
            <div
              onClick={() => {
                onClick && onClick();
                if (openFolder === uuid) {
                  if (isOpen) closeAFolder();
                  else openAFolder(uuid);
                  return;
                }
                openAFolder(uuid);
              }}
              className="flex group flex-col items-center cursor-pointer w-[100px] transition-all"
              key={uuid}
            >
              <Folder className="w-[70px]  h-[70px] stroke-[0.5px] fill-yellow-500/50 text-yellow-500 dark:text-yellow-300 dark:fill-yellow-500" />
              <span className="text-center max-w-[80px] break-words text-sm">
                {name}
              </span>
            </div>
          );
        })}
      </div>
    );
  }
}
