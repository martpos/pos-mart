/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { useProduct } from "@/hooks";
import { useParams, useRouter } from "next/navigation";
import { ButtonLoader } from "@/components/ButtonLoader";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { InputProducts } from "./config";

export function CreateProductForm() {
  const { handleSubmit, register, watch: watchForm, setValue } = useForm();
  const { Create, creatingProduct } = useProduct();
  const { push } = useRouter();
  const params = useParams();

  const { taxes, base_price } = watchForm();

  useEffect(() => {
    if (base_price === "" || taxes === "") {
      setValue("final_price", base_price);
      return;
    }

    const basePriceAsNumber = parseFloat(base_price);
    const taxesAsNumber = parseFloat(taxes);

    const increase = basePriceAsNumber * (taxesAsNumber / 100);
    const final_price = basePriceAsNumber + increase;

    setValue("final_price", final_price.toString());
  }, [taxes, base_price]);

  useEffect(() => {
    document.title = "Create Product";
    setValue("taxes", 0);
  }, []);

  return (
    <Card className="mx-3 mt-3 ">
      <CardHeader>
        <CardTitle>Create product</CardTitle>
        <CardDescription>Add your product in this inventory.</CardDescription>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={handleSubmit(async (data) => {
            await Create({
              name: data.name,
              code: data.code,
              description: data.description,
              category: data.category,
              quantity: data.quantity,
              initial_cost: data.initial_cost,
              base_price: data.base_price,
              taxes: data.taxes,
              final_price: data.final_price,
              folder_id: String(params.folder_id),
              inventory_id: String(params.inventory_id),
            });
            push(`/inventories/${params.inventory_id}/${params.folder_id}`);
          })}
          className="flex flex-col gap-3"
        >
          {InputProducts.map((inp, i) => {
            return (
              <div key={i} className="flex-col flex gap-2">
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
            <Link
              href={`/inventories/${params.inventory_id}/${params.folder_id}`}
            >
              <Button type="button" variant="destructive">
                Cancel
              </Button>
            </Link>
            <ButtonLoader
              isLoading={creatingProduct}
              baseText="Create"
              loadingText="Creating"
            />
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
