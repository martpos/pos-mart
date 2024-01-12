/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { ActionPanel, ActionPanelSkeleton } from "@/components/ActionPanel";
import { LayoutPage } from "@/components/LayoutPage";
import { Button } from "@/components/ui/button";
import { useFolder, useInventory, useProduct } from "@/hooks";
import { ScrollArea } from "@radix-ui/react-scroll-area";
import { Archive } from "lucide-react";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

export default function Page({ params }: any) {
  const { SearchAFolder } = useFolder();
  const { getInventoryById } = useInventory();
  const { SearchFolderProducts } = useProduct();
  const { data: session }: any = useSession();
  const [folder, setFolder] = useState<any>();
  const [inventory, setInventory] = useState<any>();
  const [products, setProducts] = useState<any>();

  useEffect(() => {
    async function name() {
      const folder = await SearchAFolder(params.folder_id);
      setFolder(folder.data);
      const inventory = await getInventoryById(
        params.inventory_id,
        session?.user?._id ? session?.user?._id : session?.user?.id
      );
      setInventory(inventory.inventory);
      const res = await SearchFolderProducts(params.folder_id);
      setProducts(res.docs);
    }
    if (session?.user !== undefined) {
      name();
    }
  }, [session?.user?._id, session?.user?.id]);

  return (
    <LayoutPage>
      {folder !== undefined ? (
        <ActionPanel
          title={`${folder?.name}`}
          description={`${
            folder?.description !== "" ? folder?.description : "No description"
          }`}
          keaworks={[
            { text: `Inventory: ${inventory?.name}` },
            { text: `Products ${products?.length}` },
          ]}
          preferences={{
            buttonBack: {
              render: true,
              route: `/inventory/${params.inventory_id}`,
              text: `Back to ${inventory?.name ?? "..."}`,
            },
            buttonPrimary: {
              render: true,
              route: `/inventory/${params.inventory_id}/folder/${params.folder_id}/edit`,
              icon: "Pencil",
            },
            buttonSecondary: {
              render: true,
              route: `/inventory/${params.inventory_id}/folder/${params.folder_id}/product/new`,
              text: "Create Product",
            },
            iconTitle: {
              render: true,
              icon: "Folder",
              fill: true,
            },
            viewKeaworks: true,
          }}
        />
      ) : (
        <ActionPanelSkeleton />
      )}
      <div className="w-full p-3">
        <h2 className="text-2xl font-semibold">Products</h2>
      </div>
      <ScrollArea className="h-[300px] px-3">
        {products?.length === 0 ? (
          <p className="w-full h-[300px] flex items-center justify-center text-neutral-500">
            No Folders
          </p>
        ) : (
          products !== undefined &&
          products.map((product: any, i: any) => {
            return (
              <Button
                variant="ghost"
                className="w-full flex justify-start gap-1 items-center"
                key={i}
              >
                <div className="flex items-center w-full justify-start gap-2">
                  <div className="flex items-center justify-center text-neutral-500">
                    <span className="w-[15px] h-[15px] rounded-full bg-sky-500"></span>
                  </div>
                  <p>{product.name}</p>
                </div>
                <div></div>
              </Button>
            );
          })
        )}
      </ScrollArea>
    </LayoutPage>
  );
}
