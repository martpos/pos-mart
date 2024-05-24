"use client";

import { Button, H3, Render } from "@/components";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  useBasicProductsCUD,
  useFolder,
  useFolderCUD,
  useInventory,
} from "@/contexts";
import { motion } from "framer-motion";
import {
  Anvil,
  Box,
  ChevronDown,
  ChevronRight,
  FastForward,
  FileBox,
  Files,
  FolderOpen,
  Folders,
  MoreVertical,
  Pen,
  Settings,
  Trash,
  X,
} from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useIntersectionObserver } from "usehooks-ts";
import { ModalUpdateFolder } from "../../components";
import { useOpenFolder } from "../../context/seleted-folder";

export function HeadBoardFolder() {
  const { closeAFolder } = useOpenFolder();
  const { folder } = useFolder();
  const { inventory_id, lang }: { lang: string; inventory_id: string } =
    useParams();
  const [ref, isIntersecting, entry] = useIntersectionObserver();
  const { inventory } = useInventory();
  const { deleteManyBasicProductsFromAnFolder } = useBasicProductsCUD();
  const { deleteFolder } = useFolderCUD();

  const inventoryNameLength = inventory?.name?.length || 0;
  const inventoryName =
    inventoryNameLength > 8
      ? inventory?.name.substring(0, 15)
      : inventory?.name;

  const actions = (
    <div className="flex items-center">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon">
            <MoreVertical className="icon" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem asChild>
            <ModalUpdateFolder>
              <Button
                className="cursor-pointer select-none items-center rounded-sm py-1.5 text-sm font-normal flex justify-start px-2 gap-1 w-full"
                variant="ghost"
              >
                <Pen className="icon" />
                <span>Edit Folder</span>
              </Button>
            </ModalUpdateFolder>
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={closeAFolder}
            className="cursor-pointer flex gap-1"
          >
            <X className="icon" />
            <span>Closed Folder</span>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem disabled className="cursor-pointer flex gap-1">
            <Anvil className="icon" />
            <span>Eliminate all bulk</span>
          </DropdownMenuItem>
          <DropdownMenuItem disabled className="cursor-pointer flex gap-1">
            <Files className="icon" />
            <span>Eliminate all unit variants</span>
          </DropdownMenuItem>
          <DropdownMenuItem disabled className="cursor-pointer flex gap-1">
            <FileBox className="icon" />
            <span>Eliminate all box unit</span>
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => deleteManyBasicProductsFromAnFolder(folder?.uuid!)}
            className="cursor-pointer flex gap-1"
          >
            <FastForward className="icon" />
            <span>Eliminate all basic products</span>
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => {
              deleteFolder(folder?.uuid!, closeAFolder);
            }}
            className="cursor-pointer flex gap-1"
          >
            <Trash className="icon" />
            <span>Delete Folder</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );

  const BreadcrumbFolder = (
    <div className="flex items-center max-lg:hidden">
      <FolderOpen className="stroke-1 w-5 h-5 fill-yellow-500/50  text-yellow-500 dark:text-yellow-300 dark:fill-yellow-500" />
      <ChevronRight className="icon text-neutral-500" />
      <span className="text-neutral-500 text-sm">
        {entry === undefined
          ? "Folder"
          : !isIntersecting
            ? folder?.name
            : "Folder"}
      </span>
    </div>
  );

  const BreadcrumbInventoryFolder = (
    <div className="flex gap-1 items-center lg:hidden">
      <Box className="stroke-1 w-5 h-5" />
      <ChevronRight className="icon text-neutral-500" />
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <div className="flex gap-1 items-center cursor-pointer">
            <span className="text-neutral-500 text-sm">{inventoryName}</span>
            <ChevronDown className="icon text-neutral-500" />
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuLabel>{inventory?.name}</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={closeAFolder}
            className="flex items-center gap-1"
          >
            <Folders className="icon" />
            <span>Folders</span>
          </DropdownMenuItem>
          <DropdownMenuItem asChild className="flex items-center gap-1">
            <Link
              href={`/${lang}/inventory/${inventory_id}/settings`}
              className="flex gap-1 items-center"
            >
              <Settings className="icon" />
              <span>Settings</span>
            </Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <ChevronRight className="icon text-neutral-500" />
      <FolderOpen className="stroke-1 w-[18px] h-[18px] fill-yellow-500/50  text-yellow-500 dark:text-yellow-300 dark:fill-yellow-500" />
      <span className="text-neutral-500 text-sm">
        {entry === undefined
          ? "Folder"
          : !isIntersecting
            ? folder?.name
            : "Folder"}
      </span>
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
            >
              {BreadcrumbFolder}
              {BreadcrumbInventoryFolder}
            </motion.div>
          </div>
        </header>
      </Render>
      <header className="flex w-full max-lg:flex-col gap-3 justify-between items-start">
        <div className="flex flex-col justify-start w-full">
          <div className="flex items-center justify-between gap-3 w-full">
            {BreadcrumbFolder}
            {BreadcrumbInventoryFolder}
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
