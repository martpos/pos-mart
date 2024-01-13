"use client";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { TypeFetchProducts, TypeProduct } from "@/types/product";
import { ScrollArea } from "@radix-ui/react-scroll-area";
import { Folder, MoreVertical } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import React from "react";

interface Props {
  dataProducts: TypeFetchProducts | undefined;
  products: TypeProduct[] | undefined;
}

export function Products({ dataProducts, products }: Props) {
  const { push } = useRouter();
  const params: any = useParams();

  return (
    <div className="p-3 w-full">
      <div className="w-full pb-3 flex justify-between items-center">
        <h2 className="text-2xl text-neutral-500">Products</h2>
      </div>
      <ScrollArea className="w-full h-[300px]">
        {dataProducts?.totalDocs === 0 ? (
          <p className="w-full h-[300px] flex items-center justify-center text-neutral-500">
            No Products Available
          </p>
        ) : (
          products !== undefined &&
          products.map((product: any, i: any) => {
            return (
              <>
                <Button
                  className=" w-full flex items-center my-1"
                  key={i}
                  variant="ghost"
                  onClick={() => {}}
                >
                  <div className="w-full flex justify-start gap-1 items-center">
                    <div className="flex items-center w-full justify-start gap-2">
                      <div className="flex items-center justify-center text-neutral-500">
                        <span className="w-[15px] h-[15px] rounded-full bg-blue-500"></span>
                      </div>
                      <p>{product.name}</p>
                    </div>
                  </div>
                  <div className="w-[40px] h-[40px] flex justify-center items-center text-neutral-500">
                    <MoreVertical />
                  </div>
                </Button>
                <Separator />
              </>
            );
          })
        )}
      </ScrollArea>
    </div>
  );
}
