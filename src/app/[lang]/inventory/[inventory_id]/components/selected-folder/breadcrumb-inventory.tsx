"use client";

import Link from "next/link";
import { Render } from "@/components";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { useDictionary, useInventory, useInventoryFolders } from "@/contexts";
import { ChevronDownIcon, FolderX, Folders, Settings } from "lucide-react";
import { useWindowSize } from "usehooks-ts";
import { FoldersMap } from "../folders-map";
import { useRef } from "react";
import { useParams } from "next/navigation";

export function BreadcrumbInventory() {
  const refButtonClose = useRef<HTMLButtonElement | null>(null);
  const { inventory } = useInventory();
  const { inventory_id }: { inventory_id: string } = useParams();
  const { lang } = useDictionary();
  const { width } = useWindowSize();
  const { dataFolders, folders } = useInventoryFolders();

  return (
    <Render condition={width <= 768}>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href={`/${lang}/inventory`}>Inventories</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbPage>
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1">
                <span className="max-w-[200px] whitespace-nowrap overflow-hidden text-ellipsis">
                  {inventory?.name}
                </span>
                <ChevronDownIcon className="icon" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="md:hidden" align="start">
                <DropdownMenuItem asChild>
                  <Link
                    href={`/${lang}/inventory/${inventory_id}/settings`}
                    className="flex items-center gap-1"
                  >
                    <Settings className="icon" />
                    Settings
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="flex items-center gap-1">
                  <Drawer>
                    <DrawerTrigger className="flex items-center gap-1 hover:bg-muted transition-colors w-full px-2 py-1.5 text-sm rounded-sm">
                      <Folders className="icon" />
                      Folders
                    </DrawerTrigger>
                    <DrawerContent>
                      <DrawerHeader>
                        <DrawerTitle>Folders</DrawerTitle>
                        <DrawerDescription>
                          All these folders belong to the{" "}
                          <span className="font-semibold">
                            {inventory?.name}
                          </span>
                          inventory
                        </DrawerDescription>
                      </DrawerHeader>
                      <Render condition={dataFolders?.folders.totalDocs === 0}>
                        <div className="flex flex-col w-full justify-center items-center h-[150px]">
                          <FolderX className="stroke-[0.5px] w-10 h-10 text-neutral-500" />
                          <span className="text-sm text-neutral-500">
                            No Folders
                          </span>
                        </div>
                      </Render>
                      <Render condition={dataFolders?.folders.totalDocs !== 0}>
                        <div className="w-full pb-5 px-5 h-[400px] flex flex-col overflow-scroll">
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
                      <DrawerClose ref={refButtonClose} className="hidden">
                        Close
                      </DrawerClose>
                    </DrawerContent>
                  </Drawer>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </BreadcrumbPage>
        </BreadcrumbList>
      </Breadcrumb>
    </Render>
  );
}
