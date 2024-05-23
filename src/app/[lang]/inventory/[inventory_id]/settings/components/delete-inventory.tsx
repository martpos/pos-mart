"use client";

import { H3 } from "@/components";
import { useInventories, useInventory, useInventoryFolders } from "@/contexts";
import { TextColor as tc } from "mart-next";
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
import { useOpenFolder } from "../../context/seleted-folder";

export function DeleteInventory() {
  const { deleteInventory } = useInventories();
  const { inventory, deleteInventoryContent } = useInventory();
  const { refreshFolders } = useInventoryFolders();
  const { closeAFolder } = useOpenFolder();

  const deleteInventoryAlertDialog = (
    <AlertDialog>
      <AlertDialogTrigger>
        <span className="underline cursor-pointer text-red-500 underline-offset-4">
          {tc("delete inventory", "red")}
        </span>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            Are you sure about deleting this inventory?
          </AlertDialogTitle>
          <AlertDialogDescription>
            This action is irreversible. Once the inventory is deleted, you will
            not be able to recover its contents such as folders and products.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={() => {
              deleteInventory(inventory?.uuid ?? "", "/inventory");
            }}
          >
            Delete this inventory
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
  const deleteInventoryFoldersAlertDialog = (
    <AlertDialog>
      <AlertDialogTrigger>
        <span className="underline cursor-pointer text-red-500 underline-offset-4">
          {tc("delete the contents of the inventory", "red")}
        </span>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            Are you sure you delete the contents of this inventory?
          </AlertDialogTitle>
          <AlertDialogDescription>
            Keep in mind that once the content is deleted you will not be able
            to recover it again. continue with caution
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={() =>
              deleteInventoryContent(() => {
                closeAFolder();
                refreshFolders();
              })
            }
          >
            Delete content from this inventory
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );

  return (
    <section className="flex flex-col gap-5 w-full">
      <H3 className="w-full border-b text-red-500">Delete Inventory</H3>
      <div>
        <p className="text-sm text-muted-foreground">
          Proceed with caution, any action taken here cannot be reversible, once
          the inventory is deleted you will not be able to recover its contents.
          You can {deleteInventoryAlertDialog} , or you can{" "}
          {deleteInventoryFoldersAlertDialog}, remember that these actions are
          permanent
        </p>
      </div>
    </section>
  );
}
