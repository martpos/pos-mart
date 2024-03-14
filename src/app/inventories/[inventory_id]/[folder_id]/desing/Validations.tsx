/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useAccount } from "@/hooks";
import {
  Badges,
  BadgesSkeleton,
  InfoBox,
  Pagination,
  PaginationSkeleton,
} from "@/Patterns";
import { useFolderProducts } from "@/context-mart/pos/products/getFolderProducts";
import { ProductsTable, useValuesProducts } from ".";

export function Validations() {
  const { dataFolderProducts, updateFolderProducts } = useFolderProducts();
  const { account } = useAccount();
  const { back, next, badges, badgesFree } = useValuesProducts();

  if (dataFolderProducts === undefined) {
    return (
      <div>
        <BadgesSkeleton />
        <PaginationSkeleton />
        <InfoBox loading>Gettings Products. Please wait</InfoBox>
      </div>
    );
  }

  return (
    <div>
      <Badges badges={account?.suscription === "free" ? badgesFree : badges} />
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
            (dataFolderProducts?.page! ?? 1) >= dataFolderProducts?.totalPages!,
          onClick: next,
        }}
      />
      {dataFolderProducts?.totalDocs === 0 && (
        <InfoBox alert>
          You have not created any products in this folder yet.
        </InfoBox>
      )}
      {dataFolderProducts.totalDocs !== 0 &&
        dataFolderProducts?.docs?.length !== 0 && <ProductsTable />}
    </div>
  );
}
