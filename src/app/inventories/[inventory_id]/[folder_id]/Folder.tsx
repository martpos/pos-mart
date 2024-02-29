/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { ActionPanel } from "@/components/ActionPanel";
import { ComponentValidator } from "@/components/ComponentValidator";
import { Button } from "@/components/ui/button";
import {
  useGetAInventory,
  useGetAFolder,
  useGetFolderProducts,
  useLanguage,
  useProduct,
} from "@/hooks";
import { ArrowUpRight } from "lucide-react";
import { useParams, usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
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
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Badge } from "@/components/ui/badge";
import { TypeProduct } from "@/types/product";

export function Folder() {
  const { inventory, dataInventory } = useGetAInventory();
  const { products, dataProducts, refreshProducts } = useGetFolderProducts();
  const { DeleteProduct, SearchFolderProducts } = useProduct();
  const { folder } = useGetAFolder();
  const Pathname = usePathname();
  const { inventory_id, folder_id }: any = useParams();
  const { push } = useRouter();
  const CountPage = dataProducts?.page ?? 1;
  const { tl } = useLanguage();
  const [searchValue, setSearchValue] = useState("");
  const [resultsSearch, setResultsSearch] = useState<
    TypeProduct[] | undefined
  >();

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
  }, [folder, useGetAFolder]);

  if (!folder) {
    return <LoadingPage />;
  }

  if (!dataProducts) {
    return (
      <div className="flex flex-col">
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
          className="px-3 pb-3"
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

  const map_products = products?.map(
    (
      {
        _id,
        code,
        final_price,
        name,
        uuid,
        base_price,
        category,
        quantity,
        taxes,
        description,
      },
      i
    ) => {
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
          <TableCell className="p-0 pl-3 ">
            <Drawer>
              <DrawerTrigger className="w-full h-[62px]">
                <ArrowUpRight strokeWidth={1} />
              </DrawerTrigger>
              <DrawerContent>
                <DrawerHeader>
                  <DrawerTitle className="text-3xl text-center tracking-tighter font-black capitalize">
                    {name}
                  </DrawerTitle>
                  <DrawerDescription className="text-center">
                    Manage your product, editing, deleting and setting
                    permissions
                  </DrawerDescription>
                </DrawerHeader>
                <div className="w-full flex gap-2 flex-col items-center">
                  <div className="flex w-full md:w-[600px] justify-start px-5 md:px-0">
                    <Badge
                      className="w-[120px] h-[20px] rounded-sm"
                      variant={"secondary"}
                    >
                      ID
                    </Badge>
                    <span className="text-sm whitespace-nowrap w-full overflow-hidden text-ellipsis">
                      {uuid}
                    </span>
                  </div>
                  <div className="flex w-full md:w-[600px] justify-start px-5 md:px-0">
                    <Badge
                      className="w-[100px] h-[20px] rounded-sm"
                      variant={"secondary"}
                    >
                      NAME
                    </Badge>
                    <span className="text-sm">{name}</span>
                  </div>
                  <div className="flex w-full md:w-[600px] justify-start px-5 md:px-0">
                    <Badge
                      className="w-[100px] h-[20px] rounded-sm"
                      variant={"secondary"}
                    >
                      CODE
                    </Badge>
                    <span className="text-sm">{code}</span>
                  </div>
                  <div className="flex w-full md:w-[600px] justify-start px-5 md:px-0">
                    <Badge
                      className="w-[100px] h-[20px] rounded-sm"
                      variant={"secondary"}
                    >
                      BASE PRICE
                    </Badge>
                    <span className="text-sm">{base_price}</span>
                  </div>
                  <div className="flex w-full md:w-[600px] justify-start px-5 md:px-0">
                    <Badge
                      className="w-[100px] h-[20px] rounded-sm"
                      variant={"secondary"}
                    >
                      CATEGORY
                    </Badge>
                    <span className="text-sm">
                      {category === "" ? "No category" : category}
                    </span>
                  </div>
                  <div className="flex w-full md:w-[600px] justify-start px-5 md:px-0">
                    <Badge
                      className="w-[100px] h-[20px] rounded-sm"
                      variant={"secondary"}
                    >
                      QUANTITY
                    </Badge>
                    <span className="text-sm">{quantity}</span>
                  </div>
                  <div className="flex w-full md:w-[600px] justify-start px-5 md:px-0">
                    <Badge
                      className="w-[100px] h-[20px] rounded-sm"
                      variant={"secondary"}
                    >
                      TAXES
                    </Badge>
                    <span className="text-sm">{taxes}</span>
                  </div>
                  <div className="flex w-full md:w-[600px] justify-start px-5 md:px-0">
                    <Badge
                      className="w-[100px] h-[20px] rounded-sm"
                      variant={"secondary"}
                    >
                      DESCRIPTION
                    </Badge>
                    <span className="text-sm">
                      {description === "" ? "No description" : description}
                    </span>
                  </div>
                </div>
                <DrawerFooter>
                  <div className="flex justify-center">
                    <div className="flex w-full md:w-[600px] justify-start px-1 md:px-0 gap-3">
                      <DrawerClose>
                        <Button
                          variant="destructive"
                          onClick={async () => {
                            await DeleteProduct({ uuid });
                            setTimeout(() => {
                              refreshProducts();
                            }, 1000);
                          }}
                        >
                          Delete Product
                        </Button>
                      </DrawerClose>
                      <DrawerClose>
                        <Button variant="secondary">Close</Button>
                      </DrawerClose>
                    </div>
                  </div>
                </DrawerFooter>
              </DrawerContent>
            </Drawer>
          </TableCell>
        </TableRow>
      );
    }
  );
  const map_search = resultsSearch?.map(
    (
      {
        _id,
        code,
        final_price,
        name,
        uuid,
        base_price,
        category,
        quantity,
        taxes,
        description,
      },
      i
    ) => {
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
          <TableCell className="p-0 pl-3 ">
            <Drawer>
              <DrawerTrigger className="w-full h-[62px]">
                <ArrowUpRight strokeWidth={1} />
              </DrawerTrigger>
              <DrawerContent>
                <DrawerHeader>
                  <DrawerTitle className="text-3xl text-center tracking-tighter font-black capitalize">
                    {name}
                  </DrawerTitle>
                  <DrawerDescription className="text-center">
                    Manage your product, editing, deleting and setting
                    permissions
                  </DrawerDescription>
                </DrawerHeader>
                <div className="w-full flex gap-2 flex-col items-center">
                  <div className="flex w-full md:w-[600px] justify-start px-5 md:px-0">
                    <Badge
                      className="w-[120px] h-[20px] rounded-sm"
                      variant={"secondary"}
                    >
                      ID
                    </Badge>
                    <span className="text-sm whitespace-nowrap w-full overflow-hidden text-ellipsis">
                      {uuid}
                    </span>
                  </div>
                  <div className="flex w-full md:w-[600px] justify-start px-5 md:px-0">
                    <Badge
                      className="w-[100px] h-[20px] rounded-sm"
                      variant={"secondary"}
                    >
                      NAME
                    </Badge>
                    <span className="text-sm">{name}</span>
                  </div>
                  <div className="flex w-full md:w-[600px] justify-start px-5 md:px-0">
                    <Badge
                      className="w-[100px] h-[20px] rounded-sm"
                      variant={"secondary"}
                    >
                      CODE
                    </Badge>
                    <span className="text-sm">{code}</span>
                  </div>
                  <div className="flex w-full md:w-[600px] justify-start px-5 md:px-0">
                    <Badge
                      className="w-[100px] h-[20px] rounded-sm"
                      variant={"secondary"}
                    >
                      BASE PRICE
                    </Badge>
                    <span className="text-sm">{base_price}</span>
                  </div>
                  <div className="flex w-full md:w-[600px] justify-start px-5 md:px-0">
                    <Badge
                      className="w-[100px] h-[20px] rounded-sm"
                      variant={"secondary"}
                    >
                      CATEGORY
                    </Badge>
                    <span className="text-sm">
                      {category === "" ? "No category" : category}
                    </span>
                  </div>
                  <div className="flex w-full md:w-[600px] justify-start px-5 md:px-0">
                    <Badge
                      className="w-[100px] h-[20px] rounded-sm"
                      variant={"secondary"}
                    >
                      QUANTITY
                    </Badge>
                    <span className="text-sm">{quantity}</span>
                  </div>
                  <div className="flex w-full md:w-[600px] justify-start px-5 md:px-0">
                    <Badge
                      className="w-[100px] h-[20px] rounded-sm"
                      variant={"secondary"}
                    >
                      TAXES
                    </Badge>
                    <span className="text-sm">{taxes}</span>
                  </div>
                  <div className="flex w-full md:w-[600px] justify-start px-5 md:px-0">
                    <Badge
                      className="w-[100px] h-[20px] rounded-sm"
                      variant={"secondary"}
                    >
                      DESCRIPTION
                    </Badge>
                    <span className="text-sm">
                      {description === "" ? "No description" : description}
                    </span>
                  </div>
                </div>
                <DrawerFooter>
                  <div className="flex justify-center">
                    <div className="flex w-full md:w-[600px] justify-start px-1 md:px-0 gap-3">
                      <DrawerClose>
                        <Button
                          variant="destructive"
                          onClick={async () => {
                            await DeleteProduct({ uuid });
                            refreshProducts();
                          }}
                        >
                          Delete Product
                        </Button>
                      </DrawerClose>
                      <DrawerClose>
                        <Button variant="secondary">Close</Button>
                      </DrawerClose>
                    </div>
                  </div>
                </DrawerFooter>
              </DrawerContent>
            </Drawer>
          </TableCell>
        </TableRow>
      );
    }
  );

  return (
    <ComponentValidator
      condition={folder?.name !== undefined}
      elementCheck={
        <div className="flex flex-col">
          {panel}
          <div className="flex px-3 flex-col gap-3">
            <Navbar
              funtionRefresh={refreshProducts}
              hrefButtonPrincipal={`/inventories/${inventory_id}/${folder_id}/create_product`}
              placeholderInput={nb.t("input")}
              textButtonPrincipal={nb.t("button")}
              textToolpitButtonPrincipal={nb.t("refresh")}
              onChange={async (e) => {
                const res = await SearchFolderProducts(
                  folder_id,
                  e.target.value
                );
                setSearchValue(e.target.value);
                setResultsSearch(res);
              }}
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
                <TableBody>
                  <ComponentValidator
                    condition={searchValue === ""}
                    elementCheck={map_products}
                    elementFaild={map_search}
                  />
                </TableBody>
                {products?.length === 0 && (
                  <TableCaption>
                    <div className="w-full h-[400px] flex items-center justify-center">
                      No Products
                    </div>
                  </TableCaption>
                )}
                {resultsSearch?.length === 0 && (
                  <TableCaption>
                    <div className="w-full h-[400px] flex items-center justify-center">
                      Product no found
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
