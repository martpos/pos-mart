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
  useFolder,
  useGetAFolder,
  useGetAInventory,
  useGetFolderProducts,
} from "@/hooks";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { PanelProduct } from "../Modules";

export function Info() {
  const { inventory, dataInventory } = useGetAInventory();
  const { dataProducts, refreshProducts } = useGetFolderProducts();
  const { handleSubmit, register, setValue } = useForm();
  const { UpdateFolder, updatingFolder } = useFolder();
  const { folder, refreshFolder } = useGetAFolder();

  const handleUpdateInventory = handleSubmit(async (data) => {
    await UpdateFolder({
      name: String(data.name),
      description: String(data.description),
      folder_id: String(folder?.uuid),
    });
    refreshFolder();
  });

  useEffect(() => {
    setValue("name", folder?.name);
    setValue("description", folder?.description);
  }, [folder]);

  if (!dataInventory) {
    return (
      <>
        <HeaderSkeleton />
        <NavigationSkeleton />
        <InfoBox loading>Getting Folder. Please wait</InfoBox>
      </>
    );
  }

  return (
    <div>
      <PanelProduct
        inventory={inventory}
        folder={folder}
        dataProducts={dataProducts}
        refreshProducts={refreshProducts}
      />
      <Section
        variant="secondary"
        title="Edit Folder"
        description="You can update your folder information at any time."
      >
        <form onSubmit={handleUpdateInventory} className="flex flex-col gap-3">
          <div className="flex w-full flex-col space-y-1.5">
            <Label htmlFor="name">
              Name
              <span className="text-red-500">*</span>
            </Label>
            <Input
              placeholder="Name of your folder"
              {...register("name", {
                required: true,
              })}
            />
          </div>
          <div className="flex flex-col space-y-1.5">
            <Label htmlFor="name">Description</Label>
            <Input
              placeholder="Create a description in this folder"
              {...register("description")}
            />
          </div>
          <div className="w-full flex items-center">
            <ButtonLoader
              isLoading={updatingFolder}
              baseText="Save changes"
              loadingText="Saving"
            />
          </div>
        </form>
      </Section>
    </div>
  );
}
