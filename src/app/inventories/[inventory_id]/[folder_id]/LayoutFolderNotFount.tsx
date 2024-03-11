"use client";

import { ComponentValidator } from "@/components/ComponentValidator";
import { useGetAFolder } from "@/hooks";
import { children } from "@/types";
import { FolderNotFount } from "./FolderNotFount";
import { useParams } from "next/navigation";
import {
  BadgesSkeleton,
  HeaderSkeleton,
  InfoBox,
  NavigationSkeleton,
  PaginationSkeleton,
} from "@/Patterns";

export function LayoutFolderNotFount({ children }: children) {
  const { folder } = useGetAFolder();
  const { inventory_id }: any = useParams();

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

  return (
    <ComponentValidator
      condition={folder?.name !== undefined}
      elementCheck={children}
      elementFaild={<FolderNotFount inventory_id={inventory_id} />}
    />
  );
}
