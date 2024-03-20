"use client";

import { BarSearch, Header } from "@/Patterns";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { TableCell, TableRow } from "@/components/ui/table";
import { useCashRegister } from "@/context-mart";
import { getProductsFromInventories } from "@/endpoint/pos/product";
import { TypeProduct } from "@/types/product";
import { File, MoreHorizontal, PackageCheck } from "lucide-react";
import { useEffect, useState } from "react";

export default function Page() {
  const [products, setProducts] = useState<TypeProduct[]>();
  const { cashRegister } = useCashRegister();

  const ids = cashRegister?.box?.assigned_inventories
    ?.map((item) => item?.inventory_id)
    .filter((id) => id);

  useEffect(() => {
    async function getIp() {
      if (ids && ids.length > 0) {
        const data = await getProductsFromInventories({
          data: ids.map((id) => ({ inventory_id: id })),
        });
        setProducts(data.data.docs);
        console.log(data);
      }
    }
    getIp();
  }, [ids]);

  return (
    <div className="flex w-full">
      <section className="pt-3 w-[500px]">
        <div className="border-b">
          <Header
            title="Sales Invoice"
            action={
              <Button variant="secondary" className="flex gap-1" size="xs">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            }
          />
        </div>
      </section>
      <Separator orientation="vertical" className="h-screen" />
      <ScrollArea className="h-screen w-full">
        <section className="pt-3 w-full">
          <div className="sticky top-3">
            <BarSearch placeholder="Search products" />
          </div>
          <div className="px-2">
            {products?.map(({ name, final_price }, i) => {
              return (
                <TableRow
                  className="w-full flex items-center justify-between rounded-md"
                  key={i}
                >
                  <TableCell className="flex items-center gap-1">
                    <Badge
                      variant="secondary"
                      className={`w-10 h-10 flex items-center justify-center rounded-md p-0 ${"bg-green-500/10 hover:bg-green-500/10"}`}
                    >
                      <File
                        strokeWidth={1}
                        className="w-5 h-5 text-green-500"
                      />
                    </Badge>
                    <div className="flex flex-col">
                      <span className="capitalize text-base max-w-[100px] whitespace-nowrap overflow-hidden text-ellipsis">
                        {name}
                      </span>
                      <p className="text-xs opacity-50">${final_price}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Button variant="secondary">Add</Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </div>
        </section>
      </ScrollArea>
    </div>
  );
}
