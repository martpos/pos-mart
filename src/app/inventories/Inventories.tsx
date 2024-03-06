"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ActionPanel, ActionPanelSkeleton } from "@/components/ActionPanel";
import { ComponentValidator } from "@/components/ComponentValidator";
import { keaworksPanel, preferencesPanel } from "./config";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import {
  useGetProducts,
  useGetFolders,
  useGetInventories,
  useInventory,
  useLanguage,
  useFolder,
  useProduct,
  useAccount,
} from "@/hooks";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Navbar from "./Navbar";
import { Skeleton } from "@/components/ui/skeleton";
import { TypeInventory } from "@/types";
import { TypeFolder } from "@/types/folder";
import { TypeProduct } from "@/types/product";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Circle, Folder } from "lucide-react";
import { PlanFree } from "@/subscriptionPlans";

export function Inventories() {
  const { dataInventory: data, refreshInventories } = useGetInventories();
  const { dataProducts } = useGetProducts();
  const { dataFolders } = useGetFolders();
  const { SearchInventories } = useInventory();
  const { SearchFolders } = useFolder();
  const { SearchProducts } = useProduct();
  const { account } = useAccount();
  const [folderSearchResults, setFolderSearchResults] = useState<
    TypeFolder[] | undefined
  >();
  const [productSearchResults, setProductSearchResults] = useState<
    TypeProduct[] | undefined
  >();
  const [resultsSearch, setResultsSearch] = useState<
    TypeInventory[] | undefined
  >();
  const [searchValue, setSearchValue] = useState<string>("");
  const { push } = useRouter();
  const { tl } = useLanguage();
  const ap = tl({ path: "page.inventories.action_panel" });
  const nb = tl({ path: "page.inventories.nav_bar" });
  const mi = tl({ path: "page.inventories.map_inventories" });
  const p = tl({ path: "page.inventories.pagination" });

  const condition = data !== undefined;
  const CountPage = data?.page ?? 1;
  const nextPage = () => {
    if (data === undefined) return;
    const count = CountPage + 1;
    push(`/inventories?inventory_page=${count}`);
  };

  const backPage = () => {
    if (data === undefined) return;
    const count = CountPage - 1;
    push(`/inventories?inventory_page=${count}`);
  };

  useEffect(() => {
    document.title = "Inventories - Mart";
  }, []);

  if (!data || account === undefined) {
    return (
      <div className="flex flex-col">
        <ActionPanel
          title={ap.t("title")}
          description={ap.t("description")}
          keaworks={[
            {
              text: ap.t("keaworks.1"),
              variant: "default",
            },
            { text: `${ap.t("keaworks.2")}...` },
            { text: `${ap.t("keaworks.3")}...` },
            { text: `${ap.t("keaworks.4")}...` },
            { text: `${ap.t("keaworks.5")}...` },
          ]}
          preferences={preferencesPanel}
        />
        <Navbar
          className="px-3"
          funtionRefresh={refreshInventories}
          hrefButtonPrincipal={`/inventories/create_inventory`}
          placeholderInput={nb.t("input")}
          textButtonPrincipal={nb.t("button")}
          textToolpitButtonPrincipal={nb.t("refresh")}
        />
        <div className="flex flex-col gap-1 px-3 pt-3">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => {
            return <Skeleton key={i} className="w-full h-[65px]" />;
          })}
        </div>
      </div>
    );
  }

  const { docs: inventories, page, totalPages } = data;

  const Free: [
    string | number | undefined,
    string | number | undefined,
    string | number | undefined,
    string | number | undefined
  ] = [
    page,
    `${data?.totalDocs}/${PlanFree.inventories}`,
    `${dataFolders?.totalDocs}/${PlanFree.folders * PlanFree.inventories}`,
    `${dataProducts?.totalDocs}/${(
      PlanFree.products *
      PlanFree.folders *
      PlanFree.inventories
    ).toLocaleString()}`,
  ];

  const Pro: [
    string | number | undefined,
    string | number | undefined,
    string | number | undefined,
    string | number | undefined
  ] = [page, data?.totalDocs, dataFolders?.totalDocs, dataProducts?.totalDocs];

  const keaworks = account?.suscription === "free" ? Free : Pro;

  const panel = (
    <ActionPanel
      title={ap.t("title")}
      description={ap.t("description")}
      keaworks={[...keaworksPanel(ap.t, keaworks)]}
      preferences={preferencesPanel}
    />
  );

  const map_inventories = inventories?.map(
    ({ _id, name, uuid, description }) => {
      const nd = mi.t("no_description");
      const textCardDescription = description === "" ? nd : description;
      return (
        <Link href={`/inventories/${uuid}`} key={_id}>
          <Card className="w-full h-[65px] cursor-pointer">
            <CardHeader className="p-2">
              <CardTitle className="flex relative bottom-1 flex-col text-3xl tracking-tighter font-black">
                {name}
              </CardTitle>
              <CardDescription className="relative bottom-3">
                {textCardDescription}
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>
      );
    }
  );

  const map_search = resultsSearch?.map(({ _id, name, uuid, description }) => {
    const nd = mi.t("no_description");
    const textCardDescription = description === "" ? nd : description;
    return (
      <Link href={`/inventories/${uuid}`} key={_id}>
        <Card className="w-full h-[65px] cursor-pointer">
          <CardHeader className="p-2">
            <CardTitle className="flex relative bottom-1 flex-col text-3xl tracking-tighter font-black">
              {name}
            </CardTitle>
            <CardDescription className="relative bottom-3">
              {textCardDescription}
            </CardDescription>
          </CardHeader>
        </Card>
      </Link>
    );
  });

  const map_folders = folderSearchResults?.map(
    ({ name, inventory_id, uuid }, i) => {
      return (
        <Button variant="secondary" key={i}>
          <Folder
            size={24}
            strokeWidth={1}
            className="fill-amber-500 text-amber-500"
          />
          <Link
            className="w-full md:w-[700px] flex justify-start text-2xl capitalize font-black"
            href={`/inventories/${inventory_id}/${uuid}`}
          >
            {name}
          </Link>
        </Button>
      );
    }
  );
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

  const elementCheck = (
    <div className="flex flex-col">
      {panel}
      <div className="px-3 flex flex-col gap-3">
        <Navbar
          onChange={(e) => {
            setTimeout(async () => {
              setResultsSearch(undefined);
              setFolderSearchResults(undefined);
              setProductSearchResults(undefined);
              const inventories = await SearchInventories(e.target.value);
              const folders = await SearchFolders(e.target.value);
              const products = await SearchProducts(e.target.value);
              setSearchValue(e.target.value);
              setResultsSearch(inventories);
              setFolderSearchResults(folders);
              setProductSearchResults(products);
            }, 100);
          }}
          funtionRefresh={refreshInventories}
          hrefButtonPrincipal={`/inventories/create_inventory`}
          placeholderInput={nb.t("input")}
          textButtonPrincipal={nb.t("button")}
          textToolpitButtonPrincipal={nb.t("refresh")}
        />
        <section className="flex flex-col gap-1 h-[686px]">
          {inventories?.length === 0 && (
            <p className="h-full w-full text-sm text-neutral-500 flex items-center justify-center">
              {mi.t("no_inventories")}
            </p>
          )}
          <ComponentValidator
            condition={searchValue === ""}
            elementCheck={map_inventories}
            elementFaild={
              <ComponentValidator
                condition={
                  resultsSearch !== undefined ||
                  folderSearchResults !== undefined ||
                  productSearchResults !== undefined
                }
                elementCheck={
                  <ComponentValidator
                    condition={
                      resultsSearch?.length === 0 &&
                      folderSearchResults?.length === 0 &&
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
                                  condition={
                                    folderSearchResults?.length === 0 &&
                                    productSearchResults?.length === 0
                                  }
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
                                            folderSearchResults?.length !== 0
                                          }
                                          elementCheck={
                                            <div className="flex flex-col gap-1">
                                              <span className="text-sm text-neutral-500">
                                                Folders
                                              </span>
                                              {map_folders}
                                            </div>
                                          }
                                        />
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
                elementFaild={
                  <div className="flex flex-col gap-1">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => {
                      return <Skeleton key={i} className="w-full h-[65px]" />;
                    })}
                  </div>
                }
              />
            }
          />
        </section>
        <section className="items-center flex justify-between">
          <p className="text-neutral-500 text-sm">
            {p.t("info.page")} {page}
            {p.t("info.of")} {totalPages}
          </p>
          <div className="flex gap-3 h-full items-center">
            <Button
              variant="outline"
              onClick={backPage}
              disabled={data?.page === 1}
            >
              {p.t("button.back")}
            </Button>
            <Button
              variant="outline"
              onClick={nextPage}
              disabled={data?.page! >= data?.totalPages!}
            >
              {p.t("button.next")}
            </Button>
          </div>
        </section>
      </div>
    </div>
  );

  return (
    <ComponentValidator
      condition={condition}
      elementCheck={elementCheck}
      elementFaild={<ActionPanelSkeleton />}
    />
  );
}
