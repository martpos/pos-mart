/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { ComponentValidator } from "@/components/ComponentValidator";
import { useGetAInventory, useAccount } from "@/hooks";
import { useParams } from "next/navigation";
import { FolderNotFount } from "./FolderNotFount";
import { PanelProduct, ProductsTable } from "./Modules";
import { useValuesProducts } from "./Modules/use-values";
import {
  Badges,
  BadgesSkeleton,
  HeaderSkeleton,
  InfoBox,
  NavigationSkeleton,
  Pagination,
  PaginationSkeleton,
} from "@/Patterns";
import { useFolder } from "@/context-mart";
import { useFolderProducts } from "@/context-mart/pos/products/getFolderProducts";

export function Folder() {
  const { dataFolderProducts, updateFolderProducts } = useFolderProducts();
  const { folder } = useFolder();
  const { inventory_id }: any = useParams();
  const { account } = useAccount();
  const { back, next, badges, badgesFree } = useValuesProducts();

  if (folder === undefined) {
    return (
      <>
        <HeaderSkeleton />
        <NavigationSkeleton />
        <BadgesSkeleton />
        <PaginationSkeleton />
        <InfoBox loading>Getting folder. Please wait</InfoBox>
      </>
    );
  }

  if (dataFolderProducts === undefined) {
    return (
      <div>
        <PanelProduct />
        <BadgesSkeleton />
        <PaginationSkeleton />
      </div>
    );
  }

  return (
    <ComponentValidator
      condition={folder?.name !== undefined}
      elementCheck={
        <div className="">
          <PanelProduct />
          <Badges
            badges={account?.suscription === "free" ? badgesFree : badges}
          />
          <Pagination
            results={dataFolderProducts?.docs?.length}
            page={dataFolderProducts?.page}
            refresh={updateFolderProducts}
            back={{
              disabled: (dataFolderProducts?.page ?? 1) === 1,
              onClick: back,
            }}
            next={{
              disabled:
                (dataFolderProducts?.page! ?? 1) >=
                dataFolderProducts?.totalPages!,
              onClick: next,
            }}
          />
          {dataFolderProducts?.totalDocs === 0 && (
            <InfoBox alert>
              You have not created any products in this folder yet.
            </InfoBox>
          )}
          {dataFolderProducts.totalDocs !== 0 &&
            dataFolderProducts?.docs?.length !== 0 && (
              <ProductsTable
                refreshProducts={updateFolderProducts}
                dataProducts={dataFolderProducts}
              />
            )}
        </div>
      }
      elementFaild={<FolderNotFount inventory_id={inventory_id} />}
    />
  );
}
