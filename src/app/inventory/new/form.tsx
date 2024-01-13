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
    <form
      className="w-full p-3 flex flex-col gap-3"
      onSubmit={handleCreateInventory}
    >
      {Inputs.map((inp, i) => {
        return (
          <div key={i} className="flex-col flex gap-2">
            {i === 0 && <h2 className="text-neutral-500">General</h2>}
            <div className="flex gap-3">
              {Inputs[i].map((input, i) => {
                return (
                  <div key={i} className="w-full">
                    <Label>
                      {input.title}{" "}
                      {input.required ? (
                        <span className="opacity-70 text-red-500">*</span>
                      ) : (
                        <span className="opacity-70">(optional)</span>
                      )}
                    </Label>
                    <Input
                      type={input.type}
                      {...register(input.register, {
                        required: input.required,
                      })}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
      <div className="flex justify-between">
        <Button asChild type="button" variant="destructive">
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
