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

export function Inventories() {
  const { dataInventory: data, refreshInventories } = useGetInventories();
  const { dataProducts } = useGetProducts();
  const { dataFolders } = useGetFolders();
  const { push } = useRouter();
  const { tl } = useLanguage();
  const { SearchInventories } = useInventory();
  const [searchValue, setSearchValue] = useState("");
  const [resultsSearch, setResultsSearch] = useState<
    TypeInventory[] | undefined
  >();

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

  if (!data) {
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

  const panel = (
    <ActionPanel
      title={ap.t("title")}
      description={ap.t("description")}
      keaworks={[
        ...keaworksPanel(ap.t, [
          page,
          inventories?.length,
          dataFolders?.docs?.length,
          dataProducts?.docs?.length,
        ]),
      ]}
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

  const elementCheck = (
    <div className="flex flex-col">
      {panel}
      <div className="px-3 flex flex-col gap-3">
        <Navbar
          onChange={async (e) => {
            const res = await SearchInventories(e.target.value);
            setSearchValue(e.target.value);
            setResultsSearch(res);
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
          {resultsSearch?.length === 0 && (
            <p className="h-full w-full text-sm text-neutral-500 flex items-center justify-center">
              Inventory no found
            </p>
          )}
          <ComponentValidator
            condition={searchValue === ""}
            elementCheck={map_inventories}
            elementFaild={map_search}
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
