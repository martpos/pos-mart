/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { ActionPanel } from "@/components/ActionPanel";
import { ComponentValidator } from "@/components/ComponentValidator";
import { Button } from "@/components/ui/button";
import {
  FetchingInventoryById,
  GetAFolder,
  GetFolderProducts,
  useLanguage,
} from "@/hooks";
import { ArrowUpRight } from "lucide-react";
import { useParams, usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { PreferencesPanel, keaworksPanel } from "./config";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { FolderNotFount } from "./FolderNotFount";
import { LoadingContent } from "../../LoadingContent";
import Navbar from "../../Navbar";
import { LoadingPage } from "../../LoadingPage";

export function Folder() {
  const { inventory, dataInventory } = FetchingInventoryById();
  const { products, dataProducts, refreshProducts } = GetFolderProducts();
  const { folder } = GetAFolder();
  const Pathname = usePathname();
  const { inventory_id, folder_id }: any = useParams();
  const { push } = useRouter();
  const CountPage = dataProducts?.page ?? 1;
  const { tl } = useLanguage();

  const { path } = tl({ path: "page.inventories.inventory_id.folder_id" });
  const p = tl({ path: "page.inventories.pagination" });
  const ap = tl({ path: `${path}.action_panel` });
  const nb = tl({ path: `${path}.nav_bar` });
  const mf = tl({ path: `${path}.map_folders` });

  const nextPage = () => {
    if (dataProducts === undefined) return;
    const count = CountPage + 1;
    push(`/inventories/${inventory_id}/${folder_id}?product_page=${count}`);
  };

  const backPage = () => {
    if (dataProducts === undefined) return;
    const count = CountPage - 1;
    push(`/inventories/${inventory_id}/${folder_id}?product_page=${count}`);
  };

  useEffect(() => {
    if (inventory !== undefined) {
      dataInventory?.status === 204
        ? (document.title = folder?.name + " - Mart")
        : (document.title = "Private Inventory Error - Mart");
    }
  }, [folder, GetAFolder]);

  if (!folder) {
    return <LoadingPage />;
  }

  if (!dataProducts) {
    return (
      <div className="flex flex-col gap-3">
        <ActionPanel
          title={folder?.name}
          description={folder?.description || ap.t("no_description")}
          preferences={PreferencesPanel(
            `/inventories/${inventory_id}/${folder_id}/config`,
            `/inventories/${inventory_id}`,
            ap.t("btn_back")
          )}
          keaworks={keaworksPanel("...", "...", "...", [
            ap.t("keaworks.1"),
            ap.t("keaworks.2"),
            ap.t("keaworks.3"),
            ap.t("keaworks.4"),
          ])}
        />
        <Navbar
          className="px-3"
          funtionRefresh={refreshProducts}
          hrefButtonPrincipal={`/inventories/${inventory_id}/${folder_id}/create_product`}
          placeholderInput={nb.t("input")}
          textButtonPrincipal={nb.t("button")}
          textToolpitButtonPrincipal={nb.t("refresh")}
        />
        <LoadingContent />
      </div>
    );
  }

  const { page, docs, totalDocs, totalPages } = dataProducts;

  const panel = (
    <ActionPanel
      title={folder?.name}
      description={folder?.description || ap.t("no_description")}
      preferences={PreferencesPanel(
        `/inventories/${inventory_id}/${folder_id}/config`,
        `/inventories/${inventory_id}`,
        ap.t("btn_back")
      )}
      keaworks={keaworksPanel(page, docs?.length, totalDocs, [
        ap.t("keaworks.1"),
        ap.t("keaworks.2"),
        ap.t("keaworks.3"),
        ap.t("keaworks.4"),
      ])}
    />
  );

  const map_products = products?.map(({ _id, code, final_price, name }, i) => {
    return (
      <TableRow
        key={_id}
        className="cursor-pointer"
        onClick={() => push(Pathname)}
      >
        <TableCell className="first-letter:uppercase">{i + 1}</TableCell>
        <TableCell className="first-letter:uppercase">{name}</TableCell>
        <TableCell>{code}</TableCell>
        <TableCell>{final_price}</TableCell>
        <TableCell>
          <ArrowUpRight strokeWidth={1} />
        </TableCell>
      </TableRow>
    );
  });

  return (
    <ComponentValidator
      condition={folder?.name !== undefined}
      elementCheck={
        <div className="flex flex-col gap-3">
          {panel}
          <div className="flex px-3 flex-col gap-3">
            <Navbar
              funtionRefresh={refreshProducts}
              hrefButtonPrincipal={`/inventories/${inventory_id}/${folder_id}/create_product`}
              placeholderInput={nb.t("input")}
              textButtonPrincipal={nb.t("button")}
              textToolpitButtonPrincipal={nb.t("refresh")}
            />
            <section className="flex flex-col gap-1 h-[616px]">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>#</TableHead>
                    <TableHead>{mf.t("header_table.name")}</TableHead>
                    <TableHead>{mf.t("header_table.code")}</TableHead>
                    <TableHead>{mf.t("header_table.final_price")}</TableHead>
                    <TableHead>{mf.t("header_table.action")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>{map_products}</TableBody>
                {products?.length === 0 && (
                  <TableCaption>
                    <div className="w-full h-[400px] flex items-center justify-center">
                      No Products
                    </div>
                  </TableCaption>
                )}
              </Table>
            </section>
            <section className="items-center flex justify-between">
              <p className="text-neutral-500 text-sm">
                {p.t("info.page")} {page} {p.t("info.of")} {totalPages}
              </p>
              <div className="flex gap-3 h-full items-center">
                <Button
                  disabled={dataProducts?.page === 1}
                  variant="outline"
                  onClick={backPage}
                >
                  {p.t("button.back")}
                </Button>
                <Button
                  disabled={dataProducts?.page! >= dataProducts?.totalPages!}
                  variant="outline"
                  onClick={nextPage}
                >
                  {p.t("button.next")}
                </Button>
              </div>
            </section>
          </div>
        </div>
      }
      elementFaild={<FolderNotFount inventory_id={inventory_id} />}
    />
  );
}
