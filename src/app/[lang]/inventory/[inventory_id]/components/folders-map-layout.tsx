"use client";

import { ArrowRight, Folder } from "lucide-react";
import { Button, Render } from "@/components";
import { useFolder } from "@/contexts";
import { folder } from "@/models";
import { useOpenFolder } from "../context";

interface Props {
  onClick?: () => void;
  layout?: "grid" | "rows";
  folders: folder[] | undefined;
}

export function FoldersMap({ onClick, layout = "rows", folders }: Props) {
  const { folder } = useFolder();
  const { openFolder, openAFolder, closeAFolder, isOpen } = useOpenFolder();

  if (layout === "rows") {
    return (
      <div className="lg:flex w-full lg:flex-wrap ">
        {folders?.map(({ uuid, name }) => {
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
              className="flex max-lg:w-full lg:w-[50%] items-center px-2 justify-start gap-1"
            >
              <Render
                condition={openFolder === uuid}
                failed={
                  <Folder className="icon fill-yellow-500/50 text-yellow-500 dark:text-yellow-300 dark:fill-yellow-500" />
                }
              >
                <ArrowRight className="icon" />
              </Render>
              <span className="max-[100px] text-ellipsis overflow-hidden">
                {name}
              </span>
            </Button>
          );
        })}
      </div>
    );
  }

  if (layout === "grid") {
    return (
      <div className="flex justify-start w-full flex-wrap gap-1">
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
              className="flex group flex-col items-center cursor-pointer w-[125px] transition-all"
              key={uuid}
            >
              <Folder className="w-[100px] h-[100px] stroke-[0.2px] fill-yellow-500/50 text-yellow-500 dark:text-yellow-300 dark:fill-yellow-500" />
              <span className="text-center max-w-[120px] break-words text-sm">
                {name}
              </span>
            </div>
          );
        })}
      </div>
    );
  }
}
