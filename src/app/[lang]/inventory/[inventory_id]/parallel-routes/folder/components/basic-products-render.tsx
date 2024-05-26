"use client";

import { Render } from "@/components";
import { useManyBasicProductsFolder } from "@/contexts/basic-product/many-basic-products-from-an-folder";
import { Loader2 } from "lucide-react";
import { CardBasicProducts } from "./card-basic-products";

export function BasicProductsRender() {
  const { basicProducts, loadingBasicProducts } = useManyBasicProductsFolder();

  return (
    <Render
      condition={!loadingBasicProducts}
      failed={
        <div className="w-full h-[400px] flex justify-center items-center">
          <Loader2 className="stroke-1 animate-spin" />
        </div>
      }
    >
      <Render
        condition={basicProducts?.totalDocs !== 0}
        failed={
          <span className="w-full flex items-center justify-center h-[300px] text-sm text-neutral-500">
            No products
          </span>
        }
      >
        <div className="flex flex-col gap-3">
          {basicProducts?.docs &&
            basicProducts?.docs?.map((p) => {
              return <CardBasicProducts key={p?.uuid} {...p!} />;
            })}
        </div>
      </Render>
    </Render>
  );
}
