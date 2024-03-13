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
import { useFolder as useFolderV1 } from "@/hooks";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { PanelProduct } from "../Modules";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useFolder, useInventory } from "@/context-mart";
import { useFolderProducts } from "@/context-mart/pos/products/getFolderProducts";

export function Info() {
  const { inventory, dataInventory } = useInventory();
  const { dataFolderProducts, updateFolderProducts } = useFolderProducts();
  const { handleSubmit, register, setValue } = useForm();
  const { UpdateFolder, updatingFolder } = useFolderV1();
  const { folder, updateFolder } = useFolder();

  const handleUpdateInventory = handleSubmit(async (data) => {
    await UpdateFolder({
      name: String(data.name),
      description: String(data.description),
      folder_id: String(folder?.uuid),
    });
    updateFolder();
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
      <PanelProduct />
      <Section
        title="Folder Id"
        description="Used to perform important actions on folder."
      >
        <Badge
          variant="outline"
          className="flex font-normal p-0 items-center gap-3 justify-between w-full h-10 rounded-md"
        >
          <div className="flex items-center w-full">
            <input
              value={folder?.uuid}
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
                navigator.clipboard.writeText(folder?.uuid ?? "Inventory ID");
                toast.success("Folder id copied successfully");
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
