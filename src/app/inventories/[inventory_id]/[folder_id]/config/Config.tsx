/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import {
  useGetAFolder,
  useGetFoldersInventory,
  useFolder,
  useProduct,
  useGetAInventory,
  useGetFolderProducts,
} from "@/hooks";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { toast } from "sonner";
import { Section } from "@/Patterns";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { PanelProduct } from "../Modules";

export function Config() {
  const { folder } = useGetAFolder();
  const { refreshFolders } = useGetFoldersInventory();
  const { DeleteFolderProduct } = useProduct();
  const { DeleteFolder } = useFolder();
  const { push } = useRouter();
  const { setValue } = useForm();
  const { inventory } = useGetAInventory();
  const { refreshProducts, dataProducts } = useGetFolderProducts();
  const params: any = useParams();

  const handleDeleteProducts = async (folder_uuid: string) => {
    await DeleteFolderProduct(folder_uuid);
    await DeleteFolder({ folder_uuid });
    refreshFolders();
  };

  useEffect(() => {
    setValue("name", folder?.name);
    setValue("description", folder?.description);
  }, [folder]);

  return (
    <div className="flex flex-col gap-3">
      <PanelProduct
        inventory={inventory}
        folder={folder}
        refreshProducts={refreshProducts}
        dataProducts={dataProducts}
      />
      <Section
        title="Folder Id"
        description="Used to perform important actions on folder."
      >
        <Badge
          variant="outline"
          className="flex font-normal p-0 items-center gap-3 justify-between w-full h-10 rounded-md"
        >
          <div className="flex items-center w-full">
            <input
              value={folder?.uuid}
              autoFocus={false}
              className="pl-3 bg-transparent text-sm w-full focus:outline-none"
              placeholder="Search an inventory, folder and producto"
              type="text"
            />
          </div>
          <div className="flex items-center ">
            <Separator orientation="vertical" className="h-10 mr-3" />
            <Button
              onClick={() => {
                navigator.clipboard.writeText(folder?.uuid ?? "Inventory ID");
                toast.success("Folder id copied successfully");
              }}
              className="mr-3 flex items-center gap-1"
              size="xs"
              variant="secondary"
            >
              <span>Copy</span>
            </Button>
          </div>
        </Badge>
      </Section>
      <Section
        title="Elimination area"
        description="The actions you take in this area are not reversible, please
        continue with caution."
        variant="secondary"
      >
        <div className="flex flex-col gap-5">
          <div className=" flex items-center space-x-4">
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium leading-none">Delete Folder</p>
              <p className="text-sm text-muted-foreground">
                The folder is deleted, including its contents.
              </p>
            </div>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button className="flex gap-1 items-center" variant="default">
                  <span>Delete Folder</span>
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>
                    Are you sure to delete the folder?
                  </AlertDialogTitle>
                  <AlertDialogDescription>
                    This action is irreversible. By deleting this Folder, you
                    will not You will be able to recover its content once it has
                    been deleted.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={() => {
                      handleDeleteProducts(params.folder_id);
                      push(`/inventories/${params.inventory_id}`);
                    }}
                  >
                    Yes Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
          <div className=" flex items-center space-x-4">
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium leading-none">
                Delete Products
              </p>
              <p className="text-sm text-muted-foreground">
                Only products will be removed.
              </p>
            </div>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button className="flex gap-1 items-center" variant="default">
                  <span>Delete Content</span>
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you sure of this?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action is not reversible, you will no longer be able to
                    recover your created products, continue with caution
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={async () => {
                      await DeleteFolderProduct(params.folder_id);
                    }}
                  >
                    Yes Delete Products
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </Section>
    </div>
  );
}
