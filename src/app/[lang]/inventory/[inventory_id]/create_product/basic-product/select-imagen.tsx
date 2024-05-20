"use client";

import { Button, Label, Render } from "@/components";
import { useBasicProductsCUD } from "@/contexts/basic-product/basic-product-cud";
import { Tag } from "lucide-react";
import Image from "next/image";

export function SelectImagen() {
  const {
    uploadImageBasicProduct,
    basicProductImageSrc,
    RemoveImagenBasicProduct,
  } = useBasicProductsCUD();
  return (
    <div className="flex w-[150px] flex-col gap-1">
      <Label>Image</Label>
      {basicProductImageSrc ? (
        <Image
          className="min-w-[150px] rounded-md aspect-square cursor-pointer border h-[150px] object-cover object-center"
          onClick={uploadImageBasicProduct}
          src={basicProductImageSrc}
          alt="imagen basic product"
          width={150}
          height={150}
        />
      ) : (
        <span
          onClick={uploadImageBasicProduct}
          className="w-[150px] cursor-pointer border bg-muted rounded-sm h-[150px] flex items-center justify-center"
        >
          <Tag className="stroke-1 w-[50px] h-[50px]" />
        </span>
      )}
      <Render condition={basicProductImageSrc !== null}>
        <Button onClick={RemoveImagenBasicProduct} variant="secondary">
          Remove
        </Button>
      </Render>
    </div>
  );
}
