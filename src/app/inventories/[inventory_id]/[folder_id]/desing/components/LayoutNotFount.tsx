"use client";

import { ComponentValidator } from "@/components/ComponentValidator";
import { children } from "@/types";
import { FolderNotFount } from "../ecstatic/FolderNotFount";
import { useParams } from "next/navigation";
import {
  BadgesSkeleton,
  HeaderSkeleton,
  InfoBox,
  NavigationSkeleton,
  PaginationSkeleton,
} from "@/Patterns";
import { useFolder } from "@/context-mart";

export function LayoutFolderNotFount({ children }: children) {
  const { folder } = useFolder();

  if (folder === undefined) {
    return (
      <>
        <HeaderSkeleton />
        <NavigationSkeleton />
        <BadgesSkeleton />
        <PaginationSkeleton />
        <InfoBox loading>Getting Folder. Please wait</InfoBox>
      </>
    );
  }

  return (
    <ComponentValidator
      condition={folder?.name !== undefined}
      elementCheck={children}
      elementFaild={<FolderNotFount />}
    />
  );
}
