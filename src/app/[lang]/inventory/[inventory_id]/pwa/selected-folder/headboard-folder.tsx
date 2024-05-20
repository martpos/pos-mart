"use client";

import { Button, H3, Render } from "@/components";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useFolder } from "@/contexts";
import { motion } from "framer-motion";
import {
  ChevronRight,
  FolderOpen,
  MoreVertical,
  Pen,
  Settings,
  Trash,
  X,
} from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useIntersectionObserver } from "usehooks-ts";
import { useOpenFolder } from "../../context/seleted-folder";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function HeadBoardFolder() {
  const { closeAFolder } = useOpenFolder();
  const { folder } = useFolder();
  const { inventory_id, lang }: { lang: string; inventory_id: string } =
    useParams();
  const [ref, isIntersecting, entry] = useIntersectionObserver();

  const actions = (
    <div className="flex items-center gap-1">
      <TooltipProvider delayDuration={0}>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button className="border" variant="secondary" size="icon">
              <Pen className="icon" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">
            <p>Edit Folder</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
      <TooltipProvider delayDuration={0}>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              onClick={closeAFolder}
              className="border"
              variant="secondary"
              size="icon"
            >
              <X className="icon" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">
            <p>Close Folder</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button className="border" variant="secondary" size="icon">
            <MoreVertical className="icon" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem className="cursor-pointer" asChild>
            <Link
              href={`/${lang}/inventory/${inventory_id}/settings`}
              className="flex gap-1 items-center"
            >
              <Settings className="icon" />
              <span>Settings Inventory</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer flex gap-1">
            <Trash className="icon" />
            <span>Delete Folder</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );

  return (
    <Render>
      <Render condition={entry === undefined ? false : !isIntersecting}>
        <header className="flex border-b z-10 w-full bg-background py-2 md:pt-0 sticky top-0 max-lg:flex-col gap-3 justify-between items-start">
          <div className="flex items-center justify-between gap-3 w-full">
            <motion.div
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="flex items-center"
            >
              <FolderOpen className="stroke-1 w-5 h-5 fill-yellow-500/50  text-yellow-500 dark:text-yellow-300 dark:fill-yellow-500" />
              <ChevronRight className="icon text-neutral-500" />
              <span className="text-neutral-500 text-sm">{folder?.name}</span>
            </motion.div>
          </div>
        </header>
      </Render>
      <header className="flex w-full max-lg:flex-col gap-3 justify-between items-start">
        <div className="flex flex-col justify-start w-full">
          <div className="flex items-center justify-between gap-3 w-full">
            <div className="flex items-center">
              <FolderOpen className="stroke-1 w-5 h-5 fill-yellow-500/50  text-yellow-500 dark:text-yellow-300 dark:fill-yellow-500" />
              <ChevronRight className="icon text-neutral-500" />
              <span className="text-neutral-500 text-sm">Folder</span>
            </div>
            {actions}
          </div>
          <H3 className="flex items-start">
            <span
              ref={ref}
              className="max-lg:max-w-[350px] overflow-hidden text-ellipsis"
            >
              {folder?.name}
            </span>
          </H3>
          <p className="text-sm text-ellipsis overflow-hidden max-lg:max-w-[300px] text-neutral-500">
            {folder?.description ?? "No description"}
          </p>
        </div>
      </header>
    </Render>
  );
}
