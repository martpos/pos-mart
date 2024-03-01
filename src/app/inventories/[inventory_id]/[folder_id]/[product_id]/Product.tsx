"use client";

import { useGetAProduct, useProduct } from "@/hooks";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useEffect } from "react";

export function Product() {
  const { product, refreshAProduct } = useGetAProduct();
  const { UpdateProduct, DeleteProduct } = useProduct();
  const { inventory_id, folder_id }: any = useParams();
  const { handleSubmit, register, setValue, watch } = useForm();
  const { taxes, base_price } = watch();
  const { push } = useRouter();

  useEffect(() => {
    setValue("name", product?.name);
    setValue("description", product?.description);
    setValue("code", product?.code);
    setValue("base_price", product?.base_price);
    setValue("category", product?.category);
    setValue("quantity", product?.quantity);
    setValue("taxes", product?.taxes);
    setValue("initial_cost", product?.initial_cost);
    setValue("final_price", product?.final_price);
  }, [product, setValue]);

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
  }, [taxes, base_price, setValue]);

  return (
    <div>
      <div className="px-3 pt-3">
        <Link
          href={`/inventories/${inventory_id}/${folder_id}`}
          className="rounded-md pr-3 text-sm flex items-center gap-1 text-neutral-500"
        >
          <ChevronLeft strokeWidth={1} />
          Back
        </Link>
      </div>
      <div
        key="1"
        className="grid items-start gap-6 lg:grid-cols-2 lg:gap-12 max-w-[1100px] px-5 mx-auto py-3"
      >
        <div className="w-full">
          <div className="flex items-start gap-4">
            <div className="flex flex-col">
              <h1 className="font-black flex items-center text-4xl">
                {product?.name ?? "..."}
              </h1>
              <div className="grid gap-4 text-base text-neutral-500">
                <p>
                  {product?.description === ""
                    ? "No description"
                    : product?.description ?? ""}
                </p>
              </div>
            </div>
          </div>
        </div>
        <form
          onSubmit={handleSubmit(async (data) => {
            if (product === undefined) return;
            await UpdateProduct({
              base_price: data.base_price,
              category: data.category,
              code: data.code,
              description: data.description,
              final_price: data.final_price,
              initial_cost: data.initial_cost,
              name: data.name,
              quantity: data.quantity,
              taxes: data.taxes,
              product_id: product?.uuid,
            });
            refreshAProduct();
          })}
          className="grid gap-4"
        >
          <div className="flex items-start gap-4">
            <h1 className="text-4xl font-black tracking-tighter">
              Editing Product
            </h1>
          </div>
          <div className="grid gap-4">
            <Label className="sm:col-span-1" htmlFor="name">
              Name
            </Label>
            <Textarea
              {...register("name")}
              className="h-[100px]"
              id="name"
              placeholder="Enter the product name"
            />
          </div>
          <div className="grid gap-4">
            <Label className="sm:col-span-1" htmlFor="description">
              Description
            </Label>
            <Textarea
              {...register("description")}
              className="h-[200px]"
              id="description"
              placeholder="Enter the product description"
            />
          </div>
          <div className="grid gap-4">
            <Label className="sm:col-span-1" htmlFor="code">
              Code
            </Label>
            <Input
              {...register("code")}
              id="code"
              placeholder="Enter the product code"
            />
          </div>
          <div className="grid gap-4">
            <Label className="sm:col-span-1" htmlFor="category">
              Category
            </Label>
            <Input
              {...register("category")}
              id="category"
              placeholder="Enter the product category"
            />
          </div>
          <div className="grid gap-4">
            <Label className="sm:col-span-1" htmlFor="quantity">
              Quantity
            </Label>
            <Input
              {...register("quantity")}
              id="quantity"
              placeholder="Enter the product quantity"
            />
          </div>
          <div className="grid gap-4">
            <Label className="sm:col-span-1" htmlFor="initial_cost">
              Cost
            </Label>
            <Input
              {...register("initial_cost")}
              id="initial_cost"
              placeholder="Enter the product cost"
            />
          </div>
          <div className="grid gap-4">
            <Label className="sm:col-span-1" htmlFor="base-price">
              Base Price
            </Label>
            <Input
              {...register("base_price")}
              id="base_price"
              placeholder="Enter the product base price"
            />
          </div>
          <div className="grid gap-4">
            <Label className="sm:col-span-1" htmlFor="taxes">
              Taxes
            </Label>
            <Input
              {...register("taxes")}
              id="taxes"
              placeholder="Enter the product taxes"
            />
          </div>
          <div className="grid gap-4">
            <Label className="sm:col-span-1" htmlFor="final-price">
              Final Price
            </Label>
            <Input
              {...register("final_price")}
              id="final_price"
              placeholder="Enter the product final price"
            />
          </div>
          <div className="flex flex-row-reverse justify-between">
            <div className="grid gap-4">
              <Button
                onClick={() => {
                  if (product === undefined) return;
                  DeleteProduct({ uuid: product?.uuid });
                  push(`/inventories/${inventory_id}/${folder_id}`);
                }}
                type="button"
                variant="destructive"
              >
                Delete product
              </Button>
            </div>
            <div className="grid gap-4">
              <Button type="submit">Save changes</Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
