/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { ActionPanel } from "@/components/ActionPanel";
import {
  FetchingInventoryById,
  useFolder,
  useInventory,
  useProduct,
} from "@/hooks";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { ButtonLoader } from "@/components/ButtonLoader";
import { Copy } from "lucide-react";
import { toast } from "sonner";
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
import { Switch } from "@/components/ui/switch";
import Image from "next/image";

export function Config() {
  const { updateDataInventory, updatingInventory, DeleteInventory } =
    useInventory();
  const { DeleteInventoryFolder } = useFolder();
  const { DeleteInventoryProduct } = useProduct();
  const { inventory, refreshInventory } = FetchingInventoryById();
  const { handleSubmit, register, setValue } = useForm();
  const { push } = useRouter();
  const params: any = useParams();

  const handleDeleteInventory = async (inventory_id: string) => {
    await DeleteInventoryProduct(inventory_id);
    await DeleteInventoryFolder(inventory_id);
    await DeleteInventory(inventory_id);
  };

  useEffect(() => {
    setValue("name", inventory?.name);
    setValue("description", inventory?.description);
  }, [inventory]);

  const handleUpdateInventory = handleSubmit(async (data) => {
    await updateDataInventory({
      name: String(data.name),
      description: String(data.description),
      uuid: String(params.inventory_id),
    });
    refreshInventory();
  });
  return (
    <div className="flex flex-col gap-3">
      <ActionPanel
        title={`Config Inventory ${inventory?.name ?? "..."}`}
        description="Make the required configurations in the inventory."
        preferences={{
          buttonBack: {
            render: true,
            route: `/inventories/${params.inventory_id}`,
            text: `Back to inventory`,
          },
          viewKeaworks: true,
        }}
        keaworks={[{ text: "Inventory" }, { text: inventory?.name ?? "..." }]}
      />
      <Card className="mx-3">
        <CardHeader>
          <CardTitle>Edit Inventory</CardTitle>
          <CardDescription>
            You can update your inventory information at any time.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={handleUpdateInventory}
            className="flex flex-col gap-5"
          >
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="name">
                Name <span className="text-red-500">*</span>
              </Label>
              <Input
                placeholder="Name of your inventory"
                {...register("name", {
                  required: true,
                })}
              />
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="name">Description (opcional)</Label>
              <Input
                placeholder="Create a description in this inventory"
                {...register("description")}
              />
            </div>
            <div className="w-full flex items-center justify-end">
              <ButtonLoader
                isLoading={updatingInventory}
                baseText="Save"
                loadingText="Saving"
              />
            </div>
          </form>
        </CardContent>
      </Card>
      <Card className="mx-3">
        <CardHeader>
          <CardTitle>Privacy & Security</CardTitle>
          <CardDescription>
            The security of your data comes first
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-5">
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
              <p className="text-sm font-medium leading-none">Inventory</p>
              <p className="text-sm text-muted-foreground" translate="no">
                Private
              </p>
            </div>
            <Switch disabled checked />
          </div>
        </CardContent>
      </Card>
      <Card className="mx-3">
        <CardHeader>
          <CardTitle>Inventory ID</CardTitle>
          <CardDescription>
            Used to perform important actions on inventory.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-5">
            <Input placeholder="Unique id" value={inventory?.uuid} />
            <Button
              onClick={() => {
                navigator.clipboard.writeText(
                  inventory?.uuid ?? "Inventory ID"
                );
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
              <p className="text-sm font-medium leading-none">
                Delete Inventory
              </p>
              <p className="text-sm text-muted-foreground">
                The inventory is deleted, including its contents.
              </p>
            </div>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive">Delete</Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>
                    Are you sure to delete the inventory?
                  </AlertDialogTitle>
                  <AlertDialogDescription>
                    This action is irreversible. By deleting this inventory, you
                    will not You will be able to recover its content once it has
                    been deleted.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={() => {
                      handleDeleteInventory(params.inventory_id);
                      push("/inventories");
                    }}
                  >
                    Yes Delete Inventory
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
          <div className=" flex items-center space-x-4 rounded-md border p-4">
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium leading-none">
                Delete folders and products
              </p>
              <p className="text-sm text-muted-foreground">
                Only products and folders will be removed.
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
                    recover your created products and folders, continue with
                    caution
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={async () => {
                      await DeleteInventoryProduct(params.inventory_id);
                      await DeleteInventoryFolder(params.inventory_id);
                    }}
                  >
                    Yes delete products and folders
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
