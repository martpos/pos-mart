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
  useInventory,
} from "@/hooks";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { HeaderNav } from "../General";

export function Info() {
  const { inventory, dataInventory, refreshInventory } = useGetAInventory();
  const { handleSubmit, register, setValue } = useForm();
  const { UpdateInventory, updatingInventory } = useInventory();
  const { inventory_id } = useParams();
  const { refreshFolders } = useGetFoldersInventory();

  const handleUpdateInventory = handleSubmit(async (data) => {
    await UpdateInventory({
      name: String(data.name),
      description: String(data.description),
      inventory_id: String(inventory_id),
    });
    refreshInventory();
  });

  useEffect(() => {
    setValue("name", inventory?.name);
    setValue("description", inventory?.description);
  }, [inventory]);

  if (!dataInventory) {
    return (
      <>
        <HeaderSkeleton />
        <NavigationSkeleton />
        <InfoBox loading>Getting inventory. Please wait</InfoBox>
      </>
    );
  }

  return (
    <div>
      <HeaderNav refreshFolders={refreshFolders} inventory={inventory} />
      <Section
        variant="secondary"
        title="Edit Inventory"
        description="You can update your inventory information at any time."
      >
        <form onSubmit={handleUpdateInventory} className="flex flex-col gap-3">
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
    </div>
  );
}
