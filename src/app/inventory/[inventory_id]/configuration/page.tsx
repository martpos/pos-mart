/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { ActionPanel } from "@/components/ActionPanel";
import { LayoutPage } from "@/components/LayoutPage";
import { FetchingInventoryById, useInventory } from "@/hooks";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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

export default function ConfigurationInventory({ params }: any) {
  const { inventory } = FetchingInventoryById();
  const { updateDataInventory, updatingInventory } = useInventory();
  const { handleSubmit, register, setValue } = useForm();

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
  });

  return (
    <LayoutPage>
      <ActionPanel
        title="Inventory Configuration"
        description="Make the required configurations in the inventory."
        preferences={{
          buttonBack: {
            render: true,
            route: `/inventory/${params.inventory_id}`,
            text: `Back to inventory`,
          },
          viewKeaworks: true,
        }}
        keaworks={[
          { text: "Inventory" },
          { text: "Name" },
          { text: "Description" },
        ]}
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
          <CardTitle>Delete Inventory</CardTitle>
          <CardDescription>
            This action is irreversible. By deleting this inventory, you will
            not You will be able to recover its content once it has been
            deleted.
          </CardDescription>
        </CardHeader>
        <CardFooter>
          <div className="w-full flex items-center justify-end">
            <Button variant="destructive">Delete</Button>
          </div>
        </CardFooter>
      </Card>
    </LayoutPage>
  );
}
