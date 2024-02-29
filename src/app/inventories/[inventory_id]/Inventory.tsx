/* eslint-disable react-hooks/exhaustive-deps */

"use client";
import React, { useEffect, useState } from "react";
import { ActionPanel } from "@/components/ActionPanel";
import {
  useGetAInventory,
  useGetFoldersInventory,
  useGetInventoryProducts,
  useFolder,
} from "@/hooks";
import { useParams, usePathname, useRouter } from "next/navigation";
import { keaworksPanel, PreferencesPanel } from "./config";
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
import { useTranslation } from "react-i18next";
import { TypeFolder } from "@/types/folder";
import { ComponentValidator } from "@/components/ComponentValidator";

export function Inventory() {
  const { inventory, dataInventory } = useGetAInventory();
  const { folders, dataFolders, refreshFolders } = useGetFoldersInventory();
  const { dataProducts } = useGetInventoryProducts();
  const Pathname = usePathname();
  const { inventory_id }: any = useParams();
  const { push } = useRouter();
  const CountPage = dataFolders?.page ?? 1;
  const { t } = useTranslation("global");
  const [searchValue, setSearchValue] = useState("");
  const [resultsSearch, setResultsSearch] = useState<
    TypeFolder[] | undefined
  >();
  const { SearchInventoryFolders } = useFolder();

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
  }, [inventory, Pathname, useGetAInventory]);

  if (!dataInventory) {
    return <LoadingPage />;
  }

  if (!dataFolders) {
    return (
      <div className="flex flex-col">
        <ActionPanel
          title={inventory?.name}
          description={
            inventory?.description ||
            t("page.inventories.inventory_id.action_panel.no_description")
          }
          preferences={PreferencesPanel(
            `/inventories/${inventory_id}/config`,
            t("page.inventories.inventory_id.action_panel.btn_back")
          )}
          keaworks={keaworksPanel(t, ["...", "...", "...", "..."])}
        />
        <Navbar
          className="px-3 pb-3"
          funtionRefresh={refreshFolders}
          hrefButtonPrincipal={`/inventories/${inventory_id}/create_folder`}
          placeholderInput={t("page.inventories.inventory_id.nav_bar.input")}
          textButtonPrincipal={t(
            "page.inventories.inventory_id.nav_bar.button"
          )}
          textToolpitButtonPrincipal={t(
            "page.inventories.inventory_id.nav_bar.refresh"
          )}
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
        (inventory?.description ?? "Description...") ||
        t("page.inventories.inventory_id.action_panel.no_description")
      }
      keaworks={keaworksPanel(t, [
        dataFolders.page ?? 1,
        dataFolders.docs?.length,
        dataFolders.totalDocs,
        dataProducts?.totalDocs,
      ])}
      preferences={PreferencesPanel(
        `/inventories/${inventory_id}/config`,
        t("page.inventories.inventory_id.action_panel.btn_back")
      )}
    />
  );

  const map_folders = folders?.map(({ _id, name, uuid }) => {
    return (
      <TooltipProvider delayDuration={2000} key={_id}>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              className="capitalize w-full flex justify-start text-base"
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
            <p>
              {t("page.inventories.inventory_id.map_folders.tooltip")} {name}
            </p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  });

  const map_search = resultsSearch?.map(({ _id, name, uuid }) => {
    return (
      <TooltipProvider delayDuration={2000} key={_id}>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              className="capitalize w-full flex justify-start text-base"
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
            <p>
              {t("page.inventories.inventory_id.map_folders.tooltip")} {name}
            </p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  });

  return (
    <div className="flex flex-col">
      {Panel}
      <div className="px-3 flex flex-col gap-3">
        <Navbar
          onChange={async (e) => {
            const res = await SearchInventoryFolders(
              inventory_id,
              e.target.value
            );
            setSearchValue(e.target.value);
            setResultsSearch(res);
          }}
          funtionRefresh={refreshFolders}
          hrefButtonPrincipal={`/inventories/${inventory_id}/create_folder`}
          placeholderInput={t("page.inventories.inventory_id.nav_bar.input")}
          textButtonPrincipal={t(
            "page.inventories.inventory_id.nav_bar.button"
          )}
          textToolpitButtonPrincipal={t(
            "page.inventories.inventory_id.nav_bar.refresh"
          )}
        />
        <section className="flex flex-col gap-1 h-[436px]">
          {folders?.length === 0 && (
            <div className="flex items-center justify-center h-full w-full ">
              <span className="text-sm text-neutral-500">
                {t("page.inventories.inventory_id.map_folders.no_folders")}
              </span>
            </div>
          )}
          {resultsSearch?.length === 0 && (
            <div className="flex items-center justify-center h-full w-full ">
              <span className="text-sm text-neutral-500">Folder no found</span>
            </div>
          )}
          <ComponentValidator
            condition={searchValue === ""}
            elementCheck={map_folders}
            elementFaild={map_search}
          />
        </section>
        <section className="items-center flex justify-between">
          <p className="text-neutral-500 text-sm">
            {t("page.inventories.pagination.info.page")} {page ?? 1}
            {t("page.inventories.pagination.info.of")} {totalPages}
          </p>
          <div className="flex gap-3 h-full items-center">
            <Button
              variant="outline"
              onClick={backPage}
              disabled={(dataFolders?.page ?? 1) === 1}
            >
              {t("page.inventories.pagination.button.back")}
            </Button>
            <Button
              variant="outline"
              onClick={nextPage}
              disabled={(dataFolders?.page! ?? 1) >= dataFolders?.totalPages!}
            >
              {t("page.inventories.pagination.button.next")}
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
