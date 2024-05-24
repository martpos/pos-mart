"use client";

import { Button, Render } from "@/components";
import { useFolder } from "@/contexts";
import { folder } from "@/models";
import { ArrowRight, Folder } from "lucide-react";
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
          const NameLength = name?.length;
          const Name =
            NameLength > 8 ? name.substring(0, 8).concat("...") : name;

          return (
            <button
              onClick={() => {
                onClick && onClick();
                if (openFolder === uuid) {
                  if (isOpen) closeAFolder();
                  else openAFolder(uuid);
                  return;
                }
                openAFolder(uuid);
              }}
              className="flex focus:outline-none focus:bg-muted hover:bg-muted group flex-col justify-center rounded-lg items-center cursor-pointer h-[125px] w-[125px] transition-colors"
              key={uuid}
            >
              <Folder className="w-[95px] h-[95px] stroke-[0.2px] fill-yellow-500/50 text-yellow-500 dark:text-yellow-300 dark:fill-yellow-500" />
              <span className="text-center max-w-[120px] relative bottom-1 w-full break-words text-sm font-medium">
                {Name}
              </span>
            </button>
          );
        })}
      </div>
    );
  }
}
