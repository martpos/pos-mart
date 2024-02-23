"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { useInventory } from "@/hooks";
import { ButtonLoader } from "@/components/ButtonLoader";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useRouter } from "next/navigation";

export function CreateInventoryForm() {
  const { CreateInventory, creatingInventory } = useInventory();
  const { handleSubmit, register } = useForm();
  const { push } = useRouter();

  const handleCreateInventory = handleSubmit(async (data) => {
    await CreateInventory({
      name: data.name,
      description: data.description,
    });
    push("/inventories");
  });

  useEffect(() => {
    document.title = "Create Inventory - Mart";
  }, []);

  return (
    <Card className="mx-3 mt-3">
      <CardHeader>
        <CardTitle>Create inventory</CardTitle>
        <CardDescription>
          Have better control of your products with an inventory.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleCreateInventory} className="flex flex-col gap-5">
          <div className="w-full">
            <Label>
              Name <span className="opacity-70 text-red-500">*</span>
            </Label>
            <Input
              autoFocus
              type="text"
              {...register("name", { required: true })}
            />
          </div>
          <div className="w-full">
            <Label>
              Description
              <span className="opacity-70">(optional)</span>
            </Label>
            <Input type="text" {...register("description")} />
          </div>
          <div className="flex justify-between">
            <Button type="button" variant="destructive" asChild>
              <Link href={`/inventories`}>Cancel</Link>
            </Button>
            <ButtonLoader
              isLoading={creatingInventory}
              baseText="Create"
              loadingText="Creating"
            />
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
