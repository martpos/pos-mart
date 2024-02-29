"use client";

import { ComponentValidator } from "@/components/ComponentValidator";
import { useGetAFolder } from "@/hooks";
import { children } from "@/types";
import { FolderNotFount } from "./FolderNotFount";
import { useParams } from "next/navigation";
import { LoadingPage } from "../../LoadingPage";

export function LayoutFolderNotFount({ children }: children) {
  const { folder } = useGetAFolder();
  const { inventory_id }: any = useParams();

  if (!folder) {
    return <LoadingPage />;
  }

  return (
    <ComponentValidator
      condition={folder?.name !== undefined}
      elementCheck={children}
      elementFaild={<FolderNotFount inventory_id={inventory_id} />}
    />
  );
}
