"use client";
import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { useFolder } from "@/hooks";
import { useParams, useRouter } from "next/navigation";
import { ButtonLoader } from "@/components/ButtonLoader";

type TypeInput = "text" | "password" | "email" | "number";

interface Input {
  title: string;
  required: boolean;
  type: TypeInput;
  register: string;
}

const InputProducts: Input[][] = [
  [
    { title: "Name", register: "name", required: true, type: "text" },
    { title: "Code", register: "code", required: true, type: "text" },
  ],
  [
    {
      title: "Description",
      register: "description",
      required: false,
      type: "text",
    },
  ],
  [
    {
      title: "Category",
      register: "category",
      required: false,
      type: "text",
    },
  ],
  [
    {
      title: "Quantity",
      register: "quantity",
      required: true,
      type: "number",
    },
    {
      title: "Initial cost",
      register: "initial_cost",
      required: true,
      type: "number",
    },
    {
      title: "Base price",
      register: "base_price",
      required: true,
      type: "number",
    },
  ],
  [
    {
      title: "Taxes",
      register: "taxes",
      required: true,
      type: "text",
    },
    {
      title: "Final price",
      register: "final_price",
      required: true,
      type: "number",
    },
  ],
];

export function FormNewProduct() {
  const { handleSubmit, register } = useForm();
  const { CreateFolder, creatingFolder } = useFolder();
  const { push } = useRouter();
  const params = useParams();

  return (
    <form
      onSubmit={handleSubmit(async (data) => {
        console.log(data);
      })}
      className="w-full max-w-[730px] px-3 flex flex-col gap-5"
    >
      <span className="italic opacity-70 w-full py-3 text-sm">
        Required fields are marked with an asterisk (*).
      </span>
      {InputProducts.map((inp, i) => {
        return (
          <div key={i} className="flex-col flex gap-2">
            {i === 0 && <h2 className="text-neutral-500">General</h2>}
            {i === 3 && <h2 className="text-neutral-500">Details</h2>}
            {i === 4 && <h2 className="text-neutral-500">Percentages</h2>}
            <div className="flex gap-3">
              {InputProducts[i].map((input, i) => {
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
        <Link href={`/inventory/${params.inventory_id}`}>
          <Button type="button" variant="destructive">
            Cancel
          </Button>
        </Link>
        <ButtonLoader
          isLoading={creatingFolder}
          baseText="Create Folder"
          loadingText="Creating"
        />
      </div>
    </form>
  );
}
