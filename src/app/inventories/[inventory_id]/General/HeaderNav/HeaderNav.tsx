import { Header, Navigation } from "@/Patterns";
import { Button } from "@/components/ui/button";
import { TypeInventory } from "@/types";
import { Plus } from "lucide-react";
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
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { ButtonLoader } from "@/components/ButtonLoader";
import {
  useAccount,
  useFolder,
  useGetFolders,
  useGetFoldersInventory,
} from "@/hooks";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { PlanFree } from "@/subscriptionPlans";
import { useParams } from "next/navigation";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

interface HeaderNavProps {
  inventory: TypeInventory | undefined;
  refreshFolders: () => void;
}

export function HeaderNav({ inventory, refreshFolders }: HeaderNavProps) {
  const { account } = useAccount();
  const { handleSubmit, register } = useForm();
  const { dataFolders } = useGetFoldersInventory();
  const { CreateFolder, creatingFolder } = useFolder();
  const params: any = useParams();

  return (
    <>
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
              <BreadcrumbPage>Inventory {inventory?.name}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      <Header
        title={inventory?.name}
        action={
          <Sheet>
            <SheetTrigger>
              <Button variant="secondary" className="flex gap-1" size="xs">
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
                  The folders will help you have a better order in your products
                </SheetDescription>
              </SheetHeader>
              <form
                onSubmit={handleSubmit(async (data) => {
                  if (account === undefined) return;
                  if (account?.suscription === "free") {
                    if (dataFolders?.docs?.length! >= PlanFree.folders) {
                      toast.info("Upgrade your pro subscription", {
                        cancel: {
                          label: "Close",
                        },

                        description: `You have reached the limit. The maximum inventory you can create is ${PlanFree.inventories}`,
                      });
                      return;
                    }
                  }
                  await CreateFolder({
                    name: data.name,
                    description: data.description,
                    inventory_id: String(params.inventory_id),
                  });
                  refreshFolders();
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
        back="/inventories"
      />
      <Navigation
        buttons={[
          { text: "All folders", href: `/inventories/${inventory?.uuid}` },
          { text: "Search", href: `/inventories/${inventory?.uuid}/search` },
          { text: "Edit Info", href: `/inventories/${inventory?.uuid}/info` },
          { text: "Config", href: `/inventories/${inventory?.uuid}/config` },
        ]}
        point={{ show: true, animation: false }}
      />
    </>
  );
}
