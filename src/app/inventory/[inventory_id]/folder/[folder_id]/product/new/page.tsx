/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { ActionPanel, ActionPanelSkeleton } from "@/components/ActionPanel";
import { LayoutPage } from "@/components/LayoutPage";
import { useFolder, useInventory } from "@/hooks";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { FormNewProduct } from "./form";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { ActionPanelSmall } from "@/components/ActionPanel/ActionPanelSmall";

export default function NewProductPage({ params }: any) {
  const [folder, setFolder] = useState<any>();
  const [inventory, setInventory] = useState<any>();

  const { data: session }: any = useSession();
  const { getInventoryById } = useInventory();
  const { SearchAFolder } = useFolder();
  useEffect(() => {
    async function name() {
      const folder = await SearchAFolder(params.folder_id);
      setFolder(folder.data);
      const inventory = await getInventoryById(
        params.inventory_id,
        session?.user?._id ? session?.user?._id : session?.user?.id
      );
      setInventory(inventory.inventory);
    }
    if (session?.user !== undefined) {
      name();
    }
  }, [session?.user?._id, session?.user?.id]);
  return (
    <LayoutPage>
      {inventory !== undefined ? (
        <div className="flex-col flex gap-3">
          <ActionPanelSmall
            text="Create a new product"
            route={`/inventory/${inventory?.uuid}/folder/${folder?.uuid}`}
          />
          <FormNewProduct />
        </div>
      ) : (
        <>
          <ActionPanelSkeleton />
          <div className="p-3 flex flex-col gap-5">
            <Skeleton className="w-full h-[60px]" />
            <Skeleton className="w-full h-[60px]" />
            <div className="flex justify-between">
              <Skeleton className="w-[150px] h-[40px]" />
              <Skeleton className="w-[150px] h-[40px]" />
            </div>
          </div>
        </>
      )}
    </LayoutPage>
  );
}
