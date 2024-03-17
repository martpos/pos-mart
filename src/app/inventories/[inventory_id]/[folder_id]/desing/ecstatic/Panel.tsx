/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import {
  Header,
  HeaderSkeleton,
  Navigation,
  NavigationSkeleton,
} from "@/Patterns";
import { ButtonLoader } from "@/components/ButtonLoader";
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import { useAccount, useProduct } from "@/hooks";
import { PlanFree } from "@/subscriptionPlans";
import { Folders, Plus, Search, Settings } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useValuesProducts } from "../hooks/use-values";
import { useEffect } from "react";
import {
  useFolder,
  useInventories,
  useInventory,
  useInventoryFolders,
} from "@/context-mart";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useFolderProducts } from "@/context-mart/pos/products/getFolderProducts";
import { Validator } from "@/components/Validator";

export function PanelProduct() {
  const { inventory } = useInventory();
  const { folder } = useFolder();
  const { CreateProduct, creatingProduct } = useProduct();
  const { dataFolderProducts, updateFolderProducts } = useFolderProducts();
  const { account } = useAccount();
  const { push } = useRouter();
  const { inventory_id, folder_id }: any = useParams();
  const { InputProducts } = useValuesProducts();
  const { dataInventoryFolders } = useInventoryFolders();
  const { dataInventories } = useInventories();
  const {
    handleSubmit,
    register,
    reset,
    setValue,
    watch: watchForm,
  } = useForm();
  const { taxes, base_price } = watchForm();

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

  return (
    <Validator
      isValid={folder !== undefined}
      error={
        <>
          <HeaderSkeleton />
          <NavigationSkeleton />
        </>
      }
    >
      <div className="px-3 pt-3">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href={`/inventories?ip=${dataInventories?.page ?? 1}`}>
                  Inventories
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className="scale-75" />
            <BreadcrumbItem>
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-1">
                  <BreadcrumbEllipsis className="h-4 w-4" />
                  <span className="sr-only">Toggle menu</span>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  <DropdownMenuLabel>{inventory?.name}</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <BreadcrumbLink asChild>
                      <Link
                        className="flex items-center gap-1"
                        href={`/inventories/${inventory?.uuid}?ip=${
                          dataInventories?.page ?? 1
                        }&fp=${dataInventoryFolders?.page ?? 1}`}
                      >
                        <Folders strokeWidth={1.5} className="w-4 h-4" />
                        Folders
                      </Link>
                    </BreadcrumbLink>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <BreadcrumbLink asChild>
                      <Link
                        className="flex items-center gap-1"
                        href={`/inventories/${inventory?.uuid}/search?ip=${
                          dataInventories?.page ?? 1
                        }&fp=${dataInventoryFolders?.page ?? 1}`}
                      >
                        <Search strokeWidth={1.5} className="w-4 h-4" />
                        Search
                      </Link>
                    </BreadcrumbLink>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <BreadcrumbLink asChild>
                      <Link
                        className="flex items-center gap-1"
                        href={`/inventories/${inventory?.uuid}/config?ip=${
                          dataInventories?.page ?? 1
                        }&fp=${dataInventoryFolders?.page ?? 1}`}
                      >
                        <Settings strokeWidth={1.5} className="w-4 h-4" />
                        Config
                      </Link>
                    </BreadcrumbLink>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </BreadcrumbItem>
            <BreadcrumbItem>
              <BreadcrumbLink asChild></BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className="scale-75" />
            <BreadcrumbItem>
              <BreadcrumbPage className="max-w-[200px] whitespace-nowrap overflow-hidden text-ellipsis">
                Folder {folder?.name}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      <Header
        title={folder?.name}
        action={
          <Sheet>
            <SheetTrigger asChild>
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
                  The folders will help you have a better order in your products
                </SheetDescription>
              </SheetHeader>
              <form
                onSubmit={handleSubmit(async (data) => {
                  if (account === undefined) return;
                  if (account?.suscription === "free") {
                    if (dataFolderProducts?.totalDocs! >= PlanFree.products) {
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
                    folder_id: String(folder_id),
                    inventory_id: String(inventory_id),
                  });
                  // reset();
                  updateFolderProducts();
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
                                  <span className="opacity-70">(optional)</span>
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
        icon="folder"
      />
      <Navigation
        buttons={[
          {
            text: "Products",
            href: `/inventories/${inventory_id}/${folder_id}`,
            queryKey: {
              ip: dataInventories?.page ?? "1",
              fp: dataInventoryFolders?.page ?? "1",
              pp: dataFolderProducts?.page ?? "1",
            },
          },
          {
            text: "Search",
            href: `/inventories/${inventory_id}/${folder_id}/search`,
            queryKey: {
              ip: dataInventories?.page ?? "1",
              fp: dataInventoryFolders?.page ?? "1",
              pp: dataFolderProducts?.page ?? "1",
            },
          },
          {
            text: "Info",
            href: `/inventories/${inventory_id}/${folder_id}/info`,
            queryKey: {
              ip: dataInventories?.page ?? "1",
              fp: dataInventoryFolders?.page ?? "1",
              pp: dataFolderProducts?.page ?? "1",
            },
          },
          {
            text: "Config",
            href: `/inventories/${inventory_id}/${folder_id}/config`,
            queryKey: {
              ip: dataInventories?.page ?? "1",
              fp: dataInventoryFolders?.page ?? "1",
              pp: dataFolderProducts?.page ?? "1",
            },
          },
        ]}
        point={{ show: true, animation: false }}
      />
    </Validator>
  );
}
