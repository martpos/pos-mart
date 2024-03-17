/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import {
  HeaderSkeleton,
  InfoBox,
  NavigationSkeleton,
  Section,
} from "@/Patterns";
import { ButtonLoader } from "@/components/ButtonLoader";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  useGetAInventory,
  useGetFoldersInventory,
  useInventory as useInventoryContext,
} from "@/hooks";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useInventories, useInventory } from "@/context-mart";
import { Validator } from "@/components/Validator";
import { GettingInventory } from "../desing";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function Info() {
  const { handleSubmit, register, setValue } = useForm();
  const { UpdateInventory, updatingInventory } = useInventoryContext();
  const { dataInventory, inventory, updateInventory } = useInventory();
  const { updateInventories } = useInventories();

  const { inventory_id } = useParams();

  const handleUpdateInventory = handleSubmit(async (data) => {
    await UpdateInventory({
      name: String(data.name),
      description: String(data.description),
      inventory_id: String(inventory_id),
    });
    updateInventory();
    updateInventories();
  });

  useEffect(() => {
    setValue("name", inventory?.name);
    setValue("description", inventory?.description);
  }, [inventory]);

  return (
    <div>
      <Validator
        isValid={dataInventory !== undefined}
        error={<GettingInventory />}
      >
        <Section
          title="Inventory Id"
          description="Used to perform important actions on inventory."
        >
          <Badge
            variant="outline"
            className="flex font-normal p-0 items-center gap-3 justify-between w-full h-10 rounded-md"
          >
            <div className="flex items-center w-full">
              <input
                value={inventory?.uuid}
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
                  navigator.clipboard.writeText(
                    inventory?.uuid ?? "Inventory ID"
                  );
                  toast.success("Inventory id copied successfully");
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
          variant="secondary"
          title="Edit Inventory"
          description="You can update your inventory information at any time."
        >
          <form
            onSubmit={handleUpdateInventory}
            className="flex flex-col gap-3"
          >
            <div className="flex w-full flex-col space-y-1.5">
              <Label htmlFor="name">
                Name
                <span className="text-red-500">*</span>
              </Label>
              <Input
                placeholder="Name of your inventory"
                {...register("name", {
                  required: true,
                })}
              />
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="name">Description</Label>
              <Input
                placeholder="Create a description in this inventory"
                {...register("description")}
              />
            </div>
            <div className="w-full flex items-center">
              <ButtonLoader
                isLoading={updatingInventory}
                baseText="Save changes"
                loadingText="Saving"
              />
            </div>
          </form>
        </Section>
      </Validator>
    </div>
  );
}
