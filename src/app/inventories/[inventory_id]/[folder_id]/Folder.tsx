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
  useAccount,
  useGetFoldersInventory,
  useFolder,
} from "@/hooks";
import {
  ArrowRight,
  ArrowUpRight,
  FileBox,
  FileSymlink,
  MoreHorizontal,
  Pen,
  Plus,
  Trash2,
} from "lucide-react";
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
import { TypeProduct } from "@/types/product";
import { PlanFree } from "@/subscriptionPlans";
import {
  Badges,
  BadgesSkeleton,
  Header,
  HeaderSkeleton,
  InfoBox,
  Navigation,
  NavigationSkeleton,
  Pagination,
  PaginationSkeleton,
} from "@/Patterns";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { ButtonLoader } from "@/components/ButtonLoader";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export function Folder() {
  const pn = usePathname();
  const { dataProducts, refreshProducts } = useGetFolderProducts();
  const { folder } = useGetAFolder();
  const { inventory } = useGetAInventory();
  const { inventory_id, folder_id }: any = useParams();
  const { push } = useRouter();
  const { tl } = useLanguage();
  const { account } = useAccount();
  const {
    handleSubmit,
    register,
    watch: watchForm,
    setValue,
    reset,
  } = useForm();
  const { CreateProduct, creatingProduct } = useProduct();
  const params: any = useParams();
  const { taxes, base_price } = watchForm();
  const CountPage = dataProducts?.page ?? 1;

  type TypeInput = "text" | "password" | "email" | "number";

  interface Input {
    title: string;
    required: boolean;
    type: TypeInput;
    register: string;
  }

  const { t, path } = tl({
    path: "page.inventories.inventory_id.folder_id.create_product",
  });
  const ip = tl({ path: `${path}.input` });

  const InputProducts: Input[][] = [
    [
      { title: ip.t("name"), register: "name", required: true, type: "text" },
      { title: ip.t("code"), register: "code", required: true, type: "text" },
    ],
    [
      {
        title: ip.t("description"),
        register: "description",
        required: false,
        type: "text",
      },
    ],
    [
      {
        title: ip.t("category"),
        register: "category",
        required: false,
        type: "text",
      },
    ],
    [
      {
        title: ip.t("quantity"),
        register: "quantity",
        required: true,
        type: "number",
      },
      {
        title: ip.t("initial_cost"),
        register: "initial_cost",
        required: true,
        type: "number",
      },
      {
        title: ip.t("base_price"),
        register: "base_price",
        required: true,
        type: "number",
      },
    ],
    [
      {
        title: ip.t("taxes"),
        register: "taxes",
        required: true,
        type: "text",
      },
      {
        title: ip.t("final_price"),
        register: "final_price",
        required: true,
        type: "text",
      },
    ],
  ];

  useEffect(() => {
    if (base_price === "" || taxes === "") {
      return;
    } else {
      const basePriceAsNumber = parseFloat(base_price);
      const taxesAsNumber = parseFloat(taxes);

      const increase = basePriceAsNumber * (taxesAsNumber / 100);
      const final_price = basePriceAsNumber + increase;

      if (!final_price) return;

      setValue("final_price", final_price.toString());
    }
  }, [taxes, base_price]);

  useEffect(() => {
    setValue("taxes", 0);
  }, [reset]);

  const next = () => {
    if (dataProducts === undefined) return;
    const count = CountPage + 1;
    push(`/inventories/${inventory_id}/${folder_id}?product_page=${count}`);
  };

  const back = () => {
    if (dataProducts === undefined) return;
    const count = CountPage - 1;
    push(`/inventories/${inventory_id}/${folder_id}?product_page=${count}`);
  };

  if (folder === undefined) {
    return (
      <>
        <HeaderSkeleton />
        <NavigationSkeleton />
        <BadgesSkeleton />
        <PaginationSkeleton />
        <InfoBox loading>Getting folder. Please wait</InfoBox>
      </>
    );
  }

  if (dataProducts === undefined) {
    return (
      <div>
        <div className="px-3 pt-3">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/inventories">Inventories</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="scale-75" />
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href={`/inventories/${inventory?.uuid}`}>
                    Inventory {inventory?.name}
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="scale-75" />
              <BreadcrumbItem>
                <BreadcrumbPage>Folder {folder?.name}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
        <Header
          back={`/inventories/${inventory_id}`}
          title={folder?.name}
          action={
            <Button variant="secondary" className="flex gap-1" size="xs">
              <Plus className="w-4 h-4" />
              <span>Add Product</span>
            </Button>
          }
        />
        <Navigation
          buttons={[
            { text: "All products", href: `${pn}` },
            { text: "Search a Product", href: `${pn}/search` },
            { text: "Edit Info", href: `${pn}/info` },
            { text: "Config", href: `${pn}/config` },
          ]}
          point={{ show: true, animation: false }}
        />
        <BadgesSkeleton />
        <PaginationSkeleton />
      </div>
    );
  }

  return (
    <ComponentValidator
      condition={folder?.name !== undefined}
      elementCheck={
        <div className="">
          <div className="px-3 pt-3">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link href="/inventories">Inventories</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="scale-75" />
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link href={`/inventories/${inventory?.uuid}`}>
                      Inventory {inventory?.name}
                    </Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="scale-75" />
                <BreadcrumbItem>
                  <BreadcrumbPage>Folder {folder?.name}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
          <Header
            back={`/inventories/${inventory_id}`}
            title={folder?.name}
            action={
              <Sheet>
                <SheetTrigger>
                  <Button variant="secondary" className="flex gap-1" size="xs">
                    <Plus className="w-4 h-4" />
                    <span>Add Product</span>
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle className="text-2xl font-bold">
                      Create Folder
                    </SheetTitle>
                    <SheetDescription>
                      The folders will help you have a better order in your
                      products
                    </SheetDescription>
                  </SheetHeader>
                  <form
                    onSubmit={handleSubmit(async (data) => {
                      if (account === undefined) return;
                      if (account?.suscription === "free") {
                        if (dataProducts?.docs?.length! >= PlanFree.products) {
                          toast.info("Upgrade your pro subscription", {
                            cancel: {
                              label: "Close",
                            },
                            description: `You have reached the limit. The maximum inventory you can create is ${PlanFree.inventories}`,
                          });
                          push("/inventories");
                          return;
                        }
                      }
                      await CreateProduct({
                        name: data.name,
                        code: data.code,
                        description: data.description,
                        category: data.category,
                        quantity: data.quantity,
                        initial_cost: data.initial_cost,
                        base_price: data.base_price,
                        taxes: data.taxes,
                        final_price: data.final_price,
                        folder_id: String(params.folder_id),
                        inventory_id: String(params.inventory_id),
                      });
                      reset();
                      refreshProducts();
                    })}
                    className="flex flex-col gap-1 py-3"
                  >
                    {InputProducts.map((inp, i) => {
                      return (
                        <div key={i} className="flex-col flex gap-2">
                          <div className="flex gap-3">
                            {InputProducts[i].map((input, i) => {
                              return (
                                <div key={i} className="w-full">
                                  <Label>
                                    {input.title}{" "}
                                    {input.required ? (
                                      <span className="opacity-70 text-red-500">
                                        *
                                      </span>
                                    ) : (
                                      <span className="opacity-70">
                                        (optional)
                                      </span>
                                    )}
                                  </Label>
                                  <Input
                                    type={input.type}
                                    {...register(input.register, {
                                      required: input.required,
                                    })}
                                  />
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                    <SheetFooter>
                      <SheetClose asChild>
                        <ButtonLoader
                          type="submit"
                          isLoading={creatingProduct}
                          baseText="Create"
                          loadingText="Creating"
                        />
                      </SheetClose>
                    </SheetFooter>
                  </form>
                </SheetContent>
              </Sheet>
            }
          />
          <Navigation
            buttons={[
              { text: "All products", href: `${pn}` },
              { text: "Search a Product", href: `${pn}/search` },
              { text: "Edit Info", href: `${pn}/info` },
              { text: "Config", href: `${pn}/config` },
            ]}
            point={{ show: true, animation: false }}
          />
          <Badges
            badges={[{ label: "Products", fact: dataProducts?.totalDocs }]}
          />
          <Pagination
            results={dataProducts?.docs?.length}
            page={dataProducts?.page}
            refresh={refreshProducts}
            back={{ disabled: (dataProducts?.page ?? 1) === 1, onClick: back }}
            next={{
              disabled: (dataProducts?.page! ?? 1) >= dataProducts?.totalPages!,
              onClick: next,
            }}
          />
          {dataProducts?.totalDocs === 0 && (
            <InfoBox alert>
              You have not created any products in this folder yet.
            </InfoBox>
          )}
          {dataProducts.totalDocs !== 0 && dataProducts?.docs?.length !== 0 && (
            <div className="px-3">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Code</TableHead>
                    <TableHead>Taxes</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {dataProducts?.docs?.map(
                    ({ name, code, final_price, quantity, taxes }, i) => {
                      return (
                        <TableRow key={i}>
                          <TableCell className="flex items-center gap-1">
                            <Badge
                              variant="secondary"
                              className="w-10 h-10 flex items-center justify-center rounded-md p-0"
                            >
                              <FileBox
                                strokeWidth={1.5}
                                className="w-4 h-4 opacity-50"
                              />
                            </Badge>
                            <span>{name}</span>
                          </TableCell>
                          <TableCell>{code}</TableCell>
                          <TableCell>{taxes}%</TableCell>
                          <TableCell>${final_price}</TableCell>
                          <TableCell>{quantity}</TableCell>
                          <TableCell>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button size="xs" variant="ghost">
                                  <MoreHorizontal className="w-4 h-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem asChild>
                                  <Link className="flex gap-1" href="">
                                    <Pen
                                      strokeWidth={1.5}
                                      className="w-4 h-4"
                                    />
                                    <span>Edit Product</span>
                                  </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                  <Link className="flex gap-1" href="">
                                    <Trash2
                                      strokeWidth={1.5}
                                      className="w-4 h-4"
                                    />
                                    <span>Delete Product</span>
                                  </Link>
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      );
                    }
                  )}
                </TableBody>
              </Table>
            </div>
          )}
        </div>
      }
      elementFaild={<FolderNotFount inventory_id={inventory_id} />}
    />
  );
}
