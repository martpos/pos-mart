"use client";
import Link from "next/link";
import {
  BadgesSkeleton,
  Header,
  HeaderSkeleton,
  InfoBox,
  Navigation,
  NavigationSkeleton,
  PaginationSkeleton,
} from "@/Patterns";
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
import {
  useInventories,
  useInventory,
  useInventoryFolders,
  useInventoryProducts,
} from "@/context-mart";
import { useAccount, useFolder, useGetFoldersInventory } from "@/hooks";
import { PlanFree } from "@/subscriptionPlans";
import { Folder, Plus, Search } from "lucide-react";
import { useParams, usePathname } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Validator } from "@/components/Validator";
import { Loader } from "@/components/Loader";
import { HeaderRefa } from "@/Patterns/Header/HeaderRefa";

export function PanelInventory() {
  const { account } = useAccount();
  const { inventory, dataInventory } = useInventory();
  const { dataInventoryFolders, updateInventoryFolders } =
    useInventoryFolders();
  const { CreateFolder, creatingFolder } = useFolder();
  const { inventory_id } = useParams();
  const { register, handleSubmit, reset } = useForm();
  const { dataInventories } = useInventories();
  const pn = usePathname();
  const { dataInventoryProducts } = useInventoryProducts();

  return (
    <Validator isValid={dataInventory?.status === 204}>
      <Validator
        isValid={
          pn === `/inventories/${inventory_id}` ||
          pn === `/inventories/${inventory_id}/search` ||
          pn === `/inventories/${inventory_id}/info` ||
          pn === `/inventories/${inventory_id}/config`
        }
      >
        <Validator isValid={dataInventory !== undefined} error={<Loader />}>
          <div className="flex flex-col gap-3">
            <HeaderRefa
              title={inventory?.name}
              description={inventory?.description || "No description"}
              buttons={
                <>
                  <Button
                    variant={
                      pn === `/inventories/${inventory?.uuid}`
                        ? "default"
                        : "outline"
                    }
                    asChild
                  >
                    <Link href={`/inventories/${inventory?.uuid}`}>
                      Folders {dataInventoryFolders?.totalDocs ?? ""}
                    </Link>
                  </Button>
                  <Button
                    variant={
                      pn === `/inventories/${inventory?.uuid}/`
                        ? "default"
                        : "outline"
                    }
                    asChild
                  >
                    <Link href={`/inventories/${inventory?.uuid}`}>
                      Products {dataInventoryProducts?.totalDocs ?? ""}
                    </Link>
                  </Button>
                  <div className="flex justify-between gap-2">
                    <Button
                      className="max-sm:w-full"
                      variant={
                        pn === `/inventories/${inventory?.uuid}/info`
                          ? "default"
                          : "outline"
                      }
                      asChild
                    >
                      <Link href={`/inventories/${inventory?.uuid}/info`}>
                        Info
                      </Link>
                    </Button>
                    <Button
                      className="max-sm:w-full"
                      variant={
                        pn === `/inventories/${inventory?.uuid}/config`
                          ? "default"
                          : "outline"
                      }
                      asChild
                    >
                      <Link href={`/inventories/${inventory?.uuid}/config`}>
                        Config
                      </Link>
                    </Button>
                  </div>
                </>
              }
            />
            {/* <Header
              title={inventory?.name}
              action={
                <Sheet>
                  <SheetTrigger asChild>
                    <Button
                      variant="secondary"
                      className="flex gap-1"
                      size="xs"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Create a folder</span>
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
                          if (
                            dataInventoryFolders?.totalDocs! >= PlanFree.folders
                          ) {
                            toast.info("Upgrade your pro subscription", {
                              cancel: {
                                label: "Close",
                              },

                              description: `You have reached the limit. The maximum folders you can create is ${PlanFree.folders}`,
                            });
                            return;
                          }
                        }
                        await CreateFolder({
                          name: data.name,
                          description: data.description,
                          inventory_id: String(inventory_id),
                        });
                        updateInventoryFolders();
                        reset();
                      })}
                      className="flex flex-col gap-1 py-3"
                    >
                      <div className="w-full">
                        <Label>
                          Name
                          <span className="opacity-70 text-red-500">*</span>
                        </Label>
                        <Input
                          autoFocus
                          type="text"
                          {...register("name", { required: true })}
                        />
                      </div>
                      <div className="w-full">
                        <Label>Description</Label>
                        <Input type="text" {...register("description")} />
                      </div>
                      <SheetFooter>
                        <SheetClose asChild>
                          <ButtonLoader
                            type="submit"
                            isLoading={creatingFolder}
                            baseText="Create"
                            loadingText="Creating"
                          />
                        </SheetClose>
                      </SheetFooter>
                    </form>
                  </SheetContent>
                </Sheet>
              }
              icon="inventory"
              back="/inventories"
            /> */}
          </div>
        </Validator>
      </Validator>
    </Validator>
  );
}
