/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import React from "react";
import { useInventory } from "@/hooks";
import { ArrowUpRight } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "../../components/ui/button";
import { Skeleton } from "../../components/ui/skeleton";
import { useRouter } from "next/navigation";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export function RenderInventories() {
  const { inventories, loadingInventory } = useInventory();
  const skeleton = [1, 2, 3, 4, 5];
  const { push } = useRouter();

  const inventory =
    inventories?.docs &&
    inventories?.docs.map((inventory: any, i: any) => {
      return (
        <Card
          key={i}
          onClick={() => {
            push(`/inventory/${inventory.uuid}`);
          }}
          className="w-full cursor-pointer"
        >
          <CardHeader className="p-2">
            <CardTitle className="flex flex-col">{inventory.name}</CardTitle>
            <CardDescription>
              {inventory.description === ""
                ? "No description"
                : inventory.description}
            </CardDescription>
          </CardHeader>
        </Card>
      );
    });

  const loadingInventories = (
    <div className="w-full h-full max-w-[730px] px-3 pb-3">
      <div className="flex flex-col items-center justify-center gap-2 w-full h-full rounded-md">
        {skeleton.map((ske) => {
          return (
            <div key={ske} className="w-full p-2 pb-4 flex-col flex gap-2">
              <Skeleton className="w-[200px] h-[24px]" />
              <Skeleton className="w-full h-[60px]" />
            </div>
          );
        })}
      </div>
    </div>
  );

  const viewInventories = (
    <ScrollArea className="w-full h-[500px] max-w-[730px] px-3 pb-3">
      <div className="flex flex-col items-center gap-2 w-full h-full rounded-md">
        {inventories?.totalDocs === 0 ? (
          <p className="text-center text-sm h-[400px] w-full flex items-center justify-center text-neutral-500">
            You do not have inventories created. Create your first inventory!
          </p>
        ) : (
          inventory
        )}
      </div>
    </ScrollArea>
  );

  return loadingInventory ? viewInventories : loadingInventories;
}
