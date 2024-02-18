/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import { ActionPanel, ActionPanelSkeleton } from "@/components/ActionPanel";
import { LayoutPage } from "@/components/LayoutPage";
import { GetAFolder, useFolder, useProduct } from "@/hooks";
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
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { ButtonLoader } from "@/components/ButtonLoader";
import { useForm } from "react-hook-form";
import { useEffect } from "react";

export default function Page({ params }: any) {
  const { folder } = GetAFolder();
  const { DeleteFolderProduct } = useProduct();
  const { DeleteFolder, EditFolder, updatingFolder } = useFolder();
  const { push } = useRouter();
  const { handleSubmit, register, setValue } = useForm();

  const handleDeleteProducts = async (folder_uuid: string) => {
    await DeleteFolderProduct(folder_uuid);
    await DeleteFolder({ folder_uuid });
  };

  useEffect(() => {
    setValue("name", folder?.name);
    setValue("description", folder?.description);
  }, [folder]);

  return (
    <LayoutPage>
      {folder !== undefined ? (
        <ActionPanel
          preferences={{
            buttonBack: {
              render: true,
              route: `/inventory/${params.inventory_id}/folder/${params.folder_id}`,
              text: `Back to ${folder?.name}`,
            },
            iconTitle: {
              render: true,
              icon: "Folder",
              fill: true,
            },
            viewKeaworks: true,
          }}
          title={`Edit the folder ${folder?.name}`}
          description="Edit the name and description of the folder according to your preferences and tastes."
          keaworks={[{ text: "Name" }, { text: "Description" }]}
        />
      ) : (
        <ActionPanelSkeleton />
      )}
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
                await EditFolder({
                  name: data.name,
                  description: data.description,
                  folder_uuid: folder.uuid,
                });
              }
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
      <Card className="mx-3 border-red-500">
        <CardHeader>
          <CardTitle>Delete Folder</CardTitle>
          <CardDescription>
            This action is irreversible. By deleting this Folder, you will not
            You will be able to recover its content once it has been deleted.
          </CardDescription>
        </CardHeader>
        <CardFooter>
          <div className="w-full flex items-center justify-end">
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
                      push(`/inventory/${params.inventory_id}`);
                    }}
                  >
                    Yes Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </CardFooter>
      </Card>
    </LayoutPage>
  );
}
