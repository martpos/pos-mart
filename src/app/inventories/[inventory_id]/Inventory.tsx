/* eslint-disable react-hooks/exhaustive-deps */

"use client";
import React, { useEffect, useState } from "react";
import { ActionPanel } from "@/components/ActionPanel";
import {
  useGetAInventory,
  useGetFoldersInventory,
  useGetInventoryProducts,
  useFolder,
  useProduct,
  useAccount,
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
import { Circle, Folder } from "lucide-react";
import Link from "next/link";
import { LoadingPage } from "../LoadingPage";
import Navbar from "../Navbar";
import { LoadingContent } from "../LoadingContent";
import { useTranslation } from "react-i18next";
import { TypeFolder } from "@/types/folder";
import { ComponentValidator } from "@/components/ComponentValidator";
import { TypeProduct } from "@/types/product";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Skeleton } from "@/components/ui/skeleton";
import { PlanFree } from "@/subscriptionPlans";

export function Inventory() {
  const Pathname = usePathname();
  const [searchValue, setSearchValue] = useState("");
  const [resultsSearch, setResultsSearch] = useState<
    TypeFolder[] | undefined
  >();
  const [productSearchResults, setProductSearchResults] = useState<
    TypeProduct[] | undefined
  >();
  const { inventory, dataInventory } = useGetAInventory();
  const { folders, dataFolders, refreshFolders } = useGetFoldersInventory();
  const { SearchInventoryFolders } = useFolder();
  const { SearchInventoryProducts } = useProduct();
  const { dataProducts } = useGetInventoryProducts();
  const { inventory_id }: any = useParams();
  const { push } = useRouter();
  const { t } = useTranslation("global");
  const CountPage = dataFolders?.page ?? 1;
  const { account } = useAccount();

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

  const Free: [
    string | number | undefined,
    string | number | undefined,
    string | number | undefined,
    string | number | undefined
  ] = [
    dataFolders.page ?? 1,
    dataFolders.docs?.length,
    `${dataFolders?.totalDocs}/${PlanFree.folders}`,
    `${dataProducts?.totalDocs}/${(
      PlanFree.products * PlanFree.folders
    ).toLocaleString()}`,
  ];

  const Pro: [
    string | number | undefined,
    string | number | undefined,
    string | number | undefined,
    string | number | undefined
  ] = [
    dataFolders.page ?? 1,
    dataFolders.docs?.length,
    dataFolders.totalDocs,
    dataProducts?.totalDocs,
  ];

  const keaworks = account?.suscription === "free" ? Free : Pro;

  const Panel = (
    <ActionPanel
      title={inventory?.name ?? "Title..."}
      description={
        (inventory?.description ?? "Description...") ||
        t("page.inventories.inventory_id.action_panel.no_description")
      }
      keaworks={keaworksPanel(t, keaworks)}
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

  const map_products = productSearchResults?.map(
    ({ name, inventory_id, folder_id }, i) => {
      return (
        <Button variant="secondary" key={i}>
          <Circle
            size={24}
            strokeWidth={1}
            className="fill-blue-500 text-blue-500"
          />
          <Link
            className="w-full md:w-[700px] flex justify-start text-2xl capitalize font-black"
            href={`/inventories/${inventory_id}/${folder_id}`}
          >
            {name}
          </Link>
        </Button>
      );
    }
  );

  return (
    <div className="flex flex-col">
      {Panel}
      <div className="px-3 flex flex-col gap-3">
        <Navbar
          onChange={async (e) => {
            setProductSearchResults(undefined);
            setResultsSearch(undefined);
            const folders = await SearchInventoryFolders(
              inventory_id,
              e.target.value
            );
            const products = await SearchInventoryProducts(
              inventory_id,
              e.target.value
            );
            setProductSearchResults(products);
            setResultsSearch(folders);
            setSearchValue(e.target.value);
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
          <ComponentValidator
            condition={searchValue === ""}
            elementCheck={map_folders}
            elementFaild={
              <ComponentValidator
                condition={
                  resultsSearch !== undefined ||
                  productSearchResults !== undefined
                }
                elementCheck={
                  <ComponentValidator
                    condition={
                      resultsSearch?.length === 0 &&
                      productSearchResults?.length === 0
                    }
                    elementCheck={
                      <p className="h-full w-full text-sm text-neutral-500 flex items-center justify-center">
                        Without results
                      </p>
                    }
                    elementFaild={
                      <ScrollArea className="h-[686px]">
                        <div className="flex flex-col gap-1">
                          {map_search}
                          <div className="flex w-full justify-center">
                            <Drawer>
                              <DrawerTrigger asChild>
                                <Button variant="link">Suggestions</Button>
                              </DrawerTrigger>
                              <DrawerContent>
                                <DrawerHeader>
                                  <DrawerTitle className="text-3xl text-center font-black tracking-tighter">
                                    Other results
                                  </DrawerTitle>
                                </DrawerHeader>
                                <ComponentValidator
                                  condition={productSearchResults?.length === 0}
                                  elementCheck={
                                    <span className="w-full text-sm text-neutral-500 h-[60px] flex items-center justify-center">
                                      without results
                                    </span>
                                  }
                                  elementFaild={
                                    <section className="flex flex-col gap-1 px-5 h-[400px] md:items-center w-full pb-5">
                                      <ScrollArea>
                                        <ComponentValidator
                                          condition={
                                            productSearchResults?.length !== 0
                                          }
                                          elementCheck={
                                            <div className="flex flex-col pt-5 gap-1">
                                              <span className="text-sm text-neutral-500">
                                                Products
                                              </span>
                                              {map_products}
                                            </div>
                                          }
                                        />
                                      </ScrollArea>
                                    </section>
                                  }
                                />
                              </DrawerContent>
                            </Drawer>
                          </div>
                        </div>
                      </ScrollArea>
                    }
                  />
                }
                elementFaild={<LoadingContent />}
              />
            }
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
