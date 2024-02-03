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
        <span>{product.uuid}</span>
      </section>
      <section className="flex flex-col">
        <Label>Name</Label>
        <span>{product.name}</span>
      </section>
      <section className="flex flex-col">
        <Label>Description</Label>
        <span>
          {product.description === "" ? "No Description" : product.description}
        </span>
      </section>
      <section className="flex flex-col">
        <Label>Category</Label>
        <span>
          {product.category === "" ? "No Category" : product.category}
        </span>
      </section>
      <section className="flex flex-col">
        <Label>Creation Date</Label>
        <span>{product.creation_date}</span>
      </section>
      <Separator />
      <section className="flex flex-col">
        <Label>Code</Label>
        <span>{product.code}</span>
      </section>
      <section className="flex flex-col">
        <Label>Quantity</Label>
        <span>{product.quantity}</span>
      </section>
      <section className="flex flex-col">
        <Label>Taxes</Label>
        <span>{product.taxes}</span>
      </section>
      <Separator />
      <section className="flex flex-col">
        <Label>Initial Cost</Label>
        <span>{product.initial_cost}</span>
      </section>
      <section className="flex flex-col">
        <Label>Base Price</Label>
        <span>{product.base_price}</span>
      </section>
      <section className="flex flex-col">
        <Label>Final Price</Label>
        <span>{product.final_price}</span>
      </section>
    </div>
  );
}
