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

  type TypeInput = "text" | "password" | "email" | "number";

  interface Input {
    title: string;
    required: boolean;
    type: TypeInput;
    register: string;
  }

  const Inputs: Input[][] = [
    [{ title: "Name", register: "name", required: true, type: "text" }],
    [
      {
        title: "Description",
        register: "description",
        required: false,
        type: "text",
      },
    ],
  ];

  return (
    <form
      className="w-full max-w-[730px] px-3 pt-4 flex flex-col gap-4"
      onSubmit={handleSubmit(async (data) => {
        await CreateInventory({
          name: data.name,
          description: data.description,
        });
      })}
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
