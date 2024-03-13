/* eslint-disable react-hooks/exhaustive-deps */
import { Header, Navigation } from "@/Patterns";
import { ButtonLoader } from "@/components/ButtonLoader";
import {
  Breadcrumb,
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
import { TypeInventory } from "@/types";
import { TypeFolder } from "@/types/folder";
import { TypeFetchProducts } from "@/types/product";
import { Plus } from "lucide-react";
import Link from "next/link";
import { useParams, usePathname, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useValuesProducts } from "../use-values";
import { useEffect } from "react";
import { useInventoryFolders } from "@/context-mart";

interface PanelProductProps {
  inventory: TypeInventory | undefined;
  dataProducts: TypeFetchProducts | undefined;
  folder: TypeFolder | undefined;
  refreshProducts: () => void;
}

export function PanelProduct({
  inventory,
  dataProducts,
  refreshProducts,
  folder,
}: PanelProductProps) {
  const pn = usePathname();
  const {
    handleSubmit,
    register,
    reset,
    setValue,
    watch: watchForm,
  } = useForm();
  const { CreateProduct, creatingProduct } = useProduct();
  const { account } = useAccount();
  const { push } = useRouter();
  const { inventory_id, folder_id }: any = useParams();
  const { InputProducts } = useValuesProducts({ dataProducts });
  const { taxes, base_price } = watchForm();
  const { dataInventoryFolders } = useInventoryFolders();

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
                <Link
                  href={`/inventories/${inventory?.uuid}?folder_page=${
                    dataInventoryFolders?.page ?? 1
                  }`}
                >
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
                  The folders will help you have a better order in your products
                </SheetDescription>
              </SheetHeader>
              <form
                onSubmit={handleSubmit(async (data) => {
                  if (account === undefined) return;
                  if (account?.suscription === "free") {
                    if (dataProducts?.totalDocs! >= PlanFree.products) {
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
                <ButtonLoader
                  type="submit"
                  isLoading={creatingProduct}
                  baseText="Create"
                  loadingText="Creating"
                />
                <SheetFooter>
                  <SheetClose asChild>ASD</SheetClose>
                </SheetFooter>
              </form>
            </SheetContent>
          </Sheet>
        }
      />
      <Navigation
        buttons={[
          {
            text: "All products",
            href: `/inventories/${inventory_id}/${folder_id}`,
          },
          {
            text: "Search",
            href: `/inventories/${inventory_id}/${folder_id}/search`,
          },
          {
            text: "Edit Info",
            href: `/inventories/${inventory_id}/${folder_id}/info`,
          },
          {
            text: "Config",
            href: `/inventories/${inventory_id}/${folder_id}/config`,
          },
        ]}
        point={{ show: true, animation: false }}
      />
    </div>
  );
}
