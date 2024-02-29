/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import { ActionPanel } from "@/components/ActionPanel";
import {
  useGetAFolder,
  useGetFoldersInventory,
  useFolder,
  useProduct,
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
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { ButtonLoader } from "@/components/ButtonLoader";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { Copy } from "lucide-react";
import { toast } from "sonner";

export function Config() {
  const { folder, refreshFolder } = useGetAFolder();
  const { refreshFolders } = useGetFoldersInventory();
  const { DeleteFolderProduct } = useProduct();
  const { DeleteFolder, UpdateFolder, updatingFolder } = useFolder();
  const { push } = useRouter();
  const { handleSubmit, register, setValue } = useForm();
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
      <ActionPanel
        preferences={{
          buttonBack: {
            render: true,
            route: `/inventories/${params.inventory_id}/${params.folder_id}`,
            text: `Back to ${folder?.name ?? "..."}`,
          },
          iconTitle: {
            render: true,
            icon: "Folder",
            fill: true,
          },
          viewKeaworks: true,
        }}
        title={`Config Folder ${folder?.name ?? "..."}`}
        description="Edit the name and description of the folder according to your preferences and tastes."
        keaworks={[{ text: "Name" }, { text: "Description" }]}
      />
      <Card className="mx-3">
        <CardHeader>
          <CardTitle>Edit Folder</CardTitle>
          <CardDescription>
            You can update your folder information at any time.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={handleSubmit(async (data) => {
              if (folder !== undefined) {
                await UpdateFolder({
                  name: data.name,
                  description: data.description,
                  folder_uuid: folder.uuid,
                });
              }
              refreshFolder();
            })}
            className="flex flex-col gap-5"
          >
            <div className="flex flex-col space-y-1.5">
              <Label>
                Name <span className="text-red-500">*</span>
              </Label>
              <Input
                placeholder="Name this folder"
                {...register("name", {
                  required: true,
                })}
              />
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="name">Description (opcional)</Label>
              <Input
                placeholder="Create a description in this folder"
                {...register("description")}
              />
            </div>
            <div className="w-full flex items-center justify-end">
              <ButtonLoader
                isLoading={updatingFolder}
                baseText="Save"
                loadingText="Saving"
              />
            </div>
          </form>
        </CardContent>
      </Card>
      <Card className="mx-3">
        <CardHeader>
          <CardTitle>Folder ID</CardTitle>
          <CardDescription>
            Used to perform important actions on folder.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-5">
            <Input
              placeholder="Unique id"
              value={folder?.uuid ?? "Loading..."}
            />
            <Button
              onClick={() => {
                navigator.clipboard.writeText(folder?.uuid ?? "Inventory ID");
                toast.success("Inventory id copied successfully", {
                  position: "top-right",
                });
              }}
              className="w-[45px] h-[40px]"
              size="icon"
              variant="secondary"
            >
              <Copy size={16} />
            </Button>
          </div>
        </CardContent>
      </Card>
      <Card className="mx-3 border-red-500">
        <CardHeader>
          <CardTitle>Elimination area</CardTitle>
          <CardDescription>
            The actions you take in this area are not reversible, please
            continue with caution.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <div className=" flex items-center space-x-4 rounded-md border p-4">
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium leading-none">Delete Folder</p>
              <p className="text-sm text-muted-foreground">
                The folder is deleted, including its contents.
              </p>
            </div>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive">Delete</Button>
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
          <div className=" flex items-center space-x-4 rounded-md border p-4">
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
                <Button variant="destructive">Delete</Button>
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
                    Yes Delete All Products
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
