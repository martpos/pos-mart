"use client";
import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { useInventory } from "@/hooks";
import { ButtonLoader } from "@/components/ButtonLoader";
import { Inputs } from "./contanst";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function FormNewInventory() {
  const { CreateInventory, creatingInventory } = useInventory();
  const { handleSubmit, register } = useForm();

  const handleCreateInventory = handleSubmit(async (data) => {
    await CreateInventory({
      name: data.name,
      description: data.description,
    });
  });

  return (
    <>
      <Card className="mx-3 mt-3">
        <CardHeader>
          <CardTitle>Create a new inventory</CardTitle>
          <CardDescription>
            Have better control of your products with an inventory.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={handleCreateInventory}
            className="flex flex-col gap-5"
          >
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
              <Link href={`/inventory`}>
                <Button type="button" variant="destructive">
                  Cancel
                </Button>
              </Link>
              <ButtonLoader
                isLoading={creatingInventory}
                baseText="Create Folder"
                loadingText="Creating"
              />
            </div>
          </form>
        </CardContent>
      </Card>
      <div className="h-[300px]"></div>
    </>
  );
}
