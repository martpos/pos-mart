/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { FetchingInventoryById, GetAFolder, GetFolderProducts } from "@/hooks";
import { ActionPanel, ActionPanelSkeleton } from "@/components/ActionPanel";
import { LayoutPage } from "@/components/LayoutPage";
import { Products } from "./products";
import { Skeleton } from "@/components/ui/skeleton";
import { UnauthorizedInventory } from "@/components/Unauthorized";

export default function Page({ params }: any) {
  const { inventory, dataInventory } = FetchingInventoryById();
  const { folder } = GetAFolder();
  const { products, dataProducts } = GetFolderProducts();

  return (
    <LayoutPage>
      {folder !== undefined && (
        <>
          {dataInventory?.status === 204 && (
            <>
              <ActionPanel
                title={`${folder?.name}`}
                description={`${
                  folder?.description !== ""
                    ? folder?.description
                    : "No description"
                }`}
                keaworks={[
                  { text: inventory?.name },
                  { text: `Products ${dataProducts?.totalDocs}` },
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

              <Products dataProducts={dataProducts} products={products} />
            </>
          )}
          {dataInventory?.status !== 204 && <UnauthorizedInventory />}
        </>
      )}
      {folder === undefined && (
        <>
          <ActionPanelSkeleton />
          <div className="w-full px-3 py-6 flex flex-col gap-3">
            <Skeleton className="w-full h-[40px] " />
            <Skeleton className="w-full h-[300px] " />
          </div>
        </>
      )}
    </LayoutPage>
  );
}
