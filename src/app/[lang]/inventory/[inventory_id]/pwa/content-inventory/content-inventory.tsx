"use client";

import { Render } from "@/components";
import { useFolder } from "@/contexts";
import { Loader2 } from "lucide-react";
import { useOpenFolder } from "../../context/seleted-folder";
import { BrowseFolder } from "../browse-folder/browse-folder";
import { SelectedFolder } from "../selected-folder/selected-folder";

export function ContentInventory() {
  const { isOpen } = useOpenFolder();
  const { dataFolder } = useFolder();
  let isErrors = dataFolder?.code === 401 || dataFolder?.code === 404;

  return (
    <Render condition={isOpen} failed={<BrowseFolder />}>
      <Render
        condition={dataFolder !== undefined}
        failed={
          <div className="w-full h-[300px] flex justify-center items-center">
            <Loader2 className="stroke-1 animate-spin" />
          </div>
        }
      >
        <Render condition={!isErrors} failed={"<ErrorFolder />"}>
          <SelectedFolder />
        </Render>
      </Render>
    </Render>
  );
}
