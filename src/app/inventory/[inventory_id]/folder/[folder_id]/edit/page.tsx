/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import { ActionPanel, ActionPanelSkeleton } from "@/components/ActionPanel";
import { LayoutPage } from "@/components/LayoutPage";
import { Separator } from "@/components/ui/separator";
import { GetAFolder, GetFolderProducts, useFolder, useProduct } from "@/hooks";
import { FormEditFolder } from "./form";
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

//pasos para eliminación  de la carpeta
//--- 1 preguntar si esta seguro que desea eliminar la carpeta
// 2 eliminar los productos de la carpeta
// 3 eliminar la carpeta
// 4 mensaje de eliminacion correctamente de la carpeta

export default function Page({ params }: any) {
  const { folder } = GetAFolder();
  const { DeleteFolderProduct } = useProduct();
  const { DeleteFolder } = useFolder();
  const { push } = useRouter();

  const handleDeleteProducts = async (folder_uuid: string) => {
    await DeleteFolderProduct(folder_uuid);
    await DeleteFolder({ folder_uuid });
  };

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
      <FormEditFolder folder={folder} />
      <Separator />
      <div className="px-3 flex flex-col gap-3">
        <h2 className="text-neutral-500">
          Delete: This action is irreversible. By deleting this Folder, you will
          not You will be able to recover its content once it has been deleted.
        </h2>
        <div>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive">Delete this Folder</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>
                  Are you sure to delete the folder?
                </AlertDialogTitle>
                <AlertDialogDescription>
                  This action is irreversible. By deleting this Folder, you will
                  not You will be able to recover its content once it has been
                  deleted.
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
      </div>
    </LayoutPage>
  );
}
