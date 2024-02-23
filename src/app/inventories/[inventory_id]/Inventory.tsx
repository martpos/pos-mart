/* eslint-disable react-hooks/exhaustive-deps */

"use client";
import React, { useEffect } from "react";
import { ActionPanel } from "@/components/ActionPanel";
import {
  FetchingInventoryById,
  GetFoldersInventory,
  GetInventoryProducts,
} from "@/hooks";
import { useParams, usePathname, useRouter } from "next/navigation";
import { keaworksPanel, PreferencesPanel } from "./config";
import { Input } from "@/components/ui/input";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { Folder } from "lucide-react";
import Link from "next/link";
import { LoadingPage } from "../LoadingPage";
import Navbar from "../Navbar";
import { LoadingContent } from "../LoadingContent";

export function Inventory() {
  const { inventory, dataInventory } = FetchingInventoryById();
  const { folders, dataFolders, refreshFolders } = GetFoldersInventory();
  const { dataProducts } = GetInventoryProducts();
  const Pathname = usePathname();
  const { inventory_id }: any = useParams();
  const { push } = useRouter();
  const CountPage = dataFolders?.page ?? 1;

  const nextPage = () => {
    if (dataFolders === undefined) return;
    const count = CountPage + 1;
    push(`/inventories/${inventory_id}/?folder_page=${count}`);
  };

  const backPage = () => {
    if (dataFolders === undefined) return;
    const count = CountPage - 1;
    push(`/inventories/${inventory_id}/?folder_page=${count}`);
  };

  const URL_FOLDER = (id: string) => {
    return `/inventories/${inventory_id}/${id}`;
  };

  useEffect(() => {
    if (inventory !== undefined) {
      document.title = "Mart";
      dataInventory?.status === 204
        ? (document.title = inventory?.name + " - Mart")
        : (document.title = "Private Inventory Error - Mart");
    }
  }, [inventory, Pathname, FetchingInventoryById]);

  if (!dataInventory) {
    return <LoadingPage />;
  }

  if (!dataFolders) {
    return (
      <div className="flex flex-col gap-3">
        <ActionPanel
          title={inventory?.name}
          description={inventory?.description || "No description"}
          preferences={PreferencesPanel(`/inventories/${inventory_id}/config`)}
          keaworks={keaworksPanel()}
        />
        <Navbar
          className="px-3"
          funtionRefresh={refreshFolders}
          hrefButtonPrincipal={`/inventories/${inventory_id}/create_folder`}
          placeholderInput="Search in this inventory"
          textButtonPrincipal="Create Folder"
          textToolpitButtonPrincipal="Refresh Folder"
        />
        <LoadingContent />
      </div>
    );
  }

  const { page, totalPages } = dataFolders;

  const Panel = (
    <ActionPanel
      title={inventory?.name ?? "Title..."}
      description={
        (inventory?.description ?? "Description...") || "No description"
      }
      keaworks={keaworksPanel(
        dataFolders.page,
        dataFolders.docs?.length,
        dataFolders.totalDocs,
        dataProducts?.totalDocs
      )}
      preferences={PreferencesPanel(`/inventories/${inventory_id}/config`)}
    />
  );

  const map_folders = folders?.map(({ _id, name, uuid }) => {
    return (
      <TooltipProvider delayDuration={2000} key={_id}>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              className="w-full flex justify-start"
              variant="ghost"
              asChild
            >
              <Link className="flex gap-1" href={URL_FOLDER(uuid)}>
                <Folder
                  strokeWidth={1}
                  className="text-amber-500 fill-amber-500"
                />
                {name}
              </Link>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Folder {name}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  });

  return (
    <div className="flex flex-col gap-3">
      {Panel}
      <div className="px-3 flex flex-col gap-3">
        <Navbar
          funtionRefresh={refreshFolders}
          hrefButtonPrincipal={`/inventories/${inventory_id}/create_folder`}
          placeholderInput="Search in this inventory"
          textButtonPrincipal="Create Folder"
          textToolpitButtonPrincipal="Refresh Folder"
        />
        <section className="flex flex-col gap-1 h-[436px]">
          {folders?.length === 0 && (
            <div className="flex items-center justify-center h-full w-full ">
              <span className="text-sm text-neutral-500">No Folders</span>
            </div>
          )}
          {map_folders}
        </section>
        <section className="items-center flex justify-between">
          <p className="text-neutral-500 text-sm">
            Page {page} of {totalPages}
          </p>
          <div className="flex gap-3 h-full items-center">
            <Button
              variant="outline"
              onClick={backPage}
              disabled={dataFolders?.page === 1}
            >
              Back
            </Button>
            <Button
              variant="outline"
              onClick={nextPage}
              disabled={dataFolders?.page! >= dataFolders?.totalPages!}
            >
              Next
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
