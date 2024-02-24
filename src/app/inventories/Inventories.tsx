"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ActionPanel, ActionPanelSkeleton } from "@/components/ActionPanel";
import { ComponentValidator } from "@/components/ComponentValidator";
import { keaworksPanel, preferencesPanel } from "./config";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import {
  GetAllFolders,
  GetAllProducts,
  GetInventories,
  useInventory,
} from "@/hooks";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Navbar from "./Navbar";
import { Skeleton } from "@/components/ui/skeleton";
import { useTranslation } from "react-i18next";

export function Inventories() {
  const {
    dataInventory: data,
    inventories: allInventories,
    refreshInventories,
  } = GetInventories();
  const { dataProducts } = GetAllProducts();
  const { dataFolders } = GetAllFolders();
  const { t } = useTranslation("global");
  const condition = data !== undefined;
  const { push } = useRouter();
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
      <div className="flex flex-col gap-3">
        <ActionPanel
          title={t("page.inventories.action_panel.title")}
          description={t("page.inventories.action_panel.description")}
          keaworks={[
            {
              text: t("page.inventories.action_panel.keaworks.1"),
              variant: "default",
            },
            { text: `${t("page.inventories.action_panel.keaworks.2")}...` },
            { text: `${t("page.inventories.action_panel.keaworks.3")}...` },
            { text: `${t("page.inventories.action_panel.keaworks.4")}...` },
            { text: `${t("page.inventories.action_panel.keaworks.5")}...` },
          ]}
          preferences={preferencesPanel}
        />
        <Navbar
          className="px-3"
          funtionRefresh={refreshInventories}
          hrefButtonPrincipal={`/inventories/create_inventory`}
          placeholderInput={t("page.inventories.nav_bar.input")}
          textButtonPrincipal={t("page.inventories.nav_bar.button")}
          textToolpitButtonPrincipal={t("page.inventories.nav_bar.refresh")}
        />
        <div className="flex flex-col gap-1 px-3">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => {
            return <Skeleton key={i} className="w-full h-[65px]" />;
          })}
        </div>
      </div>
    );
  }

  const { docs: inventories, totalDocs, page, totalPages } = data;

  const panel = (
    <ActionPanel
      title={t("page.inventories.action_panel.title")}
      description={t("page.inventories.action_panel.description")}
      keaworks={[
        ...keaworksPanel(t, [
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
      const nd = t("page.inventories.map_inventories.no_description");
      const textCardDescription = description === "" ? nd : description;
      return (
        <Link href={`/inventories/${uuid}`} key={_id}>
          <Card className="w-full h-[65px] cursor-pointer">
            <CardHeader className="p-2">
              <CardTitle className="flex flex-col">{name}</CardTitle>
              <CardDescription>{textCardDescription}</CardDescription>
            </CardHeader>
          </Card>
        </Link>
      );
    }
  );

  const elementCheck = (
    <div className="flex flex-col gap-3">
      {panel}
      <div className="px-3 flex flex-col gap-3">
        <Navbar
          funtionRefresh={refreshInventories}
          hrefButtonPrincipal={`/inventories/create_inventory`}
          placeholderInput={t("page.inventories.nav_bar.input")}
          textButtonPrincipal={t("page.inventories.nav_bar.button")}
          textToolpitButtonPrincipal={t("page.inventories.nav_bar.refresh")}
        />
        <section className="flex flex-col gap-1 h-[686px]">
          {inventories?.length === 0 && (
            <p className="h-full w-full text-sm text-neutral-500 flex items-center justify-center">
              {t("page.inventories.map_inventories.no_inventories")}
            </p>
          )}
          {map_inventories}
        </section>
        <section className="items-center flex justify-between">
          <p className="text-neutral-500 text-sm">
            {t("page.inventories.pagination.info.page")} {page}
            {t("page.inventories.pagination.info.of")} {totalPages}
          </p>
          <div className="flex gap-3 h-full items-center">
            <Button
              variant="outline"
              onClick={backPage}
              disabled={data?.page === 1}
            >
              {t("page.inventories.pagination.button.back")}
            </Button>
            <Button
              variant="outline"
              onClick={nextPage}
              disabled={data?.page! >= data?.totalPages!}
            >
              {t("page.inventories.pagination.button.next")}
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
