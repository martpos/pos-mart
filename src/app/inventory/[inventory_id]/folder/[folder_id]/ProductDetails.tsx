import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { TypeProduct } from "@/types/product";
import React from "react";

interface Props {
  product: TypeProduct;
}

export function ProductDetails({ product }: Props) {
  return (
    <div className="flex-col flex gap-5">
      <section className="flex flex-col">
        <Label>Id</Label>
        <span className="text-neutral-300">{product.uuid}</span>
      </section>
      <section className="flex flex-col">
        <Label>Name</Label>
        <span className="text-neutral-300">{product.name}</span>
      </section>
      <section className="flex flex-col">
        <Label>Description</Label>
        <span className="text-neutral-300">
          {product.description === "" ? "No Description" : product.description}
        </span>
      </section>
      <section className="flex flex-col">
        <Label>Category</Label>
        <span className="text-neutral-300">
          {product.category === "" ? "No Category" : product.category}
        </span>
      </section>
      <section className="flex flex-col">
        <Label>Creation Date</Label>
        <span className="text-neutral-300">{product.creation_date}</span>
      </section>
      <Separator />
      <section className="flex flex-col">
        <Label>Code</Label>
        <span className="text-neutral-300">{product.code}</span>
      </section>
      <section className="flex flex-col">
        <Label>Quantity</Label>
        <span className="text-neutral-300">{product.quantity}</span>
      </section>
      <section className="flex flex-col">
        <Label>Taxes</Label>
        <span>{product.taxes}</span>
      </section>
      <Separator />
      <section className="flex flex-col">
        <Label>Initial Cost</Label>
        <span className="text-neutral-300">{product.initial_cost}</span>
      </section>
      <section className="flex flex-col">
        <Label>Base Price</Label>
        <span className="text-neutral-300">{product.base_price}</span>
      </section>
      <section className="flex flex-col">
        <Label>Final Price</Label>
        <span className="text-neutral-300">{product.final_price}</span>
      </section>
    </div>
  );
}
