"use client";
import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { useInventory } from "@/hooks";
import { ButtonLoader } from "@/components/ButtonLoader";

export function FormNewInventory() {
  const { handleSubmit, register } = useForm();
  const { CreateInventory, creatingInventory } = useInventory();

  return (
    <form
      className="w-full max-w-[730px] px-3 flex flex-col gap-5"
      onSubmit={handleSubmit(async (data) => {
        await CreateInventory({
          name: data.name,
          description: data.description,
        });
      })}
    >
      <div className="w-full">
        <Label>
          inventory name <span className="opacity-70">*</span>
        </Label>
        <Input
          autoFocus
          type="text"
          {...register("name", { required: true })}
        />
      </div>
      <div className="w-full">
        <Label>
          Inventory description <span className="opacity-70">(optional)</span>
        </Label>
        <Input
          type="text"
          {...register("description", {
            maxLength: 155,
          })}
        />
      </div>
      <div className="flex justify-between">
        <Button asChild type="button" variant="secondary">
          <Link href="/inventory">Cancel</Link>
        </Button>
        <ButtonLoader
          isLoading={creatingInventory}
          baseText="Create Inventory"
          loadingText="Creating..."
          type="submit"
        />
      </div>
    </form>
  );
}
