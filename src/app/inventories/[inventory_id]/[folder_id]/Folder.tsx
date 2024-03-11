/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { ComponentValidator } from "@/components/ComponentValidator";
import {
  useGetAInventory,
  useGetAFolder,
  useGetFolderProducts,
  useAccount,
} from "@/hooks";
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

export function Folder() {
  const { dataProducts, refreshProducts } = useGetFolderProducts();
  const { folder } = useGetAFolder();
  const { inventory } = useGetAInventory();
  const { inventory_id }: any = useParams();
  const { account } = useAccount();
  const { back, next, badges, badgesFree } = useValuesProducts({
    dataProducts,
  });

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

  if (dataProducts === undefined) {
    return (
      <div>
        <PanelProduct
          inventory={inventory}
          folder={folder}
          dataProducts={dataProducts}
          refreshProducts={refreshProducts}
        />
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
          <PanelProduct
            inventory={inventory}
            folder={folder}
            dataProducts={dataProducts}
            refreshProducts={refreshProducts}
          />
          <Badges
            badges={account?.suscription === "free" ? badgesFree : badges}
          />
          <Pagination
            results={dataProducts?.docs?.length}
            page={dataProducts?.page}
            refresh={refreshProducts}
            back={{ disabled: (dataProducts?.page ?? 1) === 1, onClick: back }}
            next={{
              disabled: (dataProducts?.page! ?? 1) >= dataProducts?.totalPages!,
              onClick: next,
            }}
          />
          {dataProducts?.totalDocs === 0 && (
            <InfoBox alert>
              You have not created any products in this folder yet.
            </InfoBox>
          )}
          {dataProducts.totalDocs !== 0 && dataProducts?.docs?.length !== 0 && (
            <ProductsTable
              refreshProducts={refreshProducts}
              dataProducts={dataProducts}
            />
          )}
        </div>
      }
      elementFaild={<FolderNotFount inventory_id={inventory_id} />}
    />
  );
}
