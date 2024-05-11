"use client";

import { Render } from "@/components";
import { LoadingFolder } from "../../components";
import { useOpenFolder } from "../../context/seleted-folder";
import { BrowseFolder } from "../browse-folder/browse-folder";
import { SelectedFolder } from "../selected-folder/selected-folder";

export function ContentInventory() {
  const { isOpen } = useOpenFolder();

  return (
    <Render condition={isOpen} failed={<BrowseFolder />}>
      <LoadingFolder>
        <SelectedFolder />
      </LoadingFolder>
    </Render>
  );
}
