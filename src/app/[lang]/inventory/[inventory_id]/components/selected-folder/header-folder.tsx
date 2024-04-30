"use client";

import { Button, H3 } from "@/components";
import { Ellipsis, EllipsisVertical, FolderOpen, Menu } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useOpenFolder } from "../../context/seleted-folder";
import { useFolder } from "@/contexts";

export function HeaderFolder() {
  const { closeAFolder } = useOpenFolder();
  const { folder } = useFolder();

  return (
    <header className="flex justify-between items-start">
      <div className="flex flex-col justify-start">
        <H3 className="flex items-center">
          <FolderOpen className="stroke-1 fill-yellow-500/50  text-yellow-500 dark:text-yellow-300 dark:fill-yellow-500" />
          <span className="max-lg:max-w-[300px] overflow-hidden text-ellipsis">
            {folder?.name}
          </span>
        </H3>
        <p className="text-sm text-ellipsis overflow-hidden max-lg:max-w-[250px] lg:max-w-[500px] h-[14px] text-neutral-500">
          {folder?.description ?? "No description"}
        </p>
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Button size="icon" variant="ghost">
            <EllipsisVertical className="icon" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem>Edit Folder</DropdownMenuItem>
          <DropdownMenuItem onClick={closeAFolder}>
            Close Folder
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
