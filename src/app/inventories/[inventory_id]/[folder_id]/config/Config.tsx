/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import {
  useGetFoldersInventory,
  useFolder as useFolderV1,
  useProduct,
  useGetAInventory,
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
import { Section } from "@/Patterns";
import { PanelProduct } from "../Modules";
import Image from "next/image";
import { Switch } from "@/components/ui/switch";
import { useFolder } from "@/context-mart";
import { useFolderProducts } from "@/context-mart/pos/products/getFolderProducts";

export function Config() {
  const { folder } = useFolder();
  const { refreshFolders } = useGetFoldersInventory();
  const { DeleteFolderProduct } = useProduct();
  const { DeleteFolder } = useFolderV1();
  const { push } = useRouter();
  const { setValue } = useForm();
  const { inventory } = useGetAInventory();
  const { dataFolderProducts, updateFolderProducts } = useFolderProducts();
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
      <PanelProduct />
      <Section
        title="Privacy & Security"
        description="The security of your data comes first"
      >
        <div className=" flex items-center space-x-4 rounded-md">
          <div className="h-[30px] w-[30px] flex items-center justify-center">
            <Image
              src="/favicon-mart.png"
              alt=""
              width="25"
              height="25"
              quality={100}
              priority={true}
            />
          </div>
          <div className="flex-1 space-y-1">
            <p className="text-sm font-medium leading-none">Folder</p>
            <p className="text-sm opacity-90" translate="no">
              Private
            </p>
          </div>
          <Switch disabled checked />
        </div>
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
