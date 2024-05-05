"use client";

import { Render } from "@/components";
import { useOpenFolder } from "../../context/seleted-folder";
import { BreadcrumbInventory } from "./breadcrumb-inventory";
import { HeaderFolder } from "./header-folder";
import { NavigationFolder } from "./navigation-folder";
import { ProductsTableFolder } from "./products-table-folder";
import { useFolder } from "@/contexts";
import { Loader2 } from "lucide-react";
import { AllFolders } from "./all-folders";
import { ErrorFolder } from "./errror-folder";

export function SelectedFolder() {
  const { isOpen } = useOpenFolder();
  const { dataFolder } = useFolder();
  let isErrors = dataFolder?.code === 401 || dataFolder?.code === 404;

  return (
    <Render condition={isOpen} failed={<AllFolders />}>
      <Render
        condition={dataFolder !== undefined}
        failed={
          <div className="w-full h-[300px] flex justify-center items-center">
            <Loader2 className="stroke-1 animate-spin" />
          </div>
        }
      >
        <Render condition={!isErrors} failed={<ErrorFolder />}>
          <article className="flex w-full flex-col gap-3 pb-5">
            <div className="z-10 sticky top-16 bg-background pt-5 pb-2 flex w-full flex-col gap-5">
              <BreadcrumbInventory />
              <div className="flex flex-col gap-3">
                <HeaderFolder />
                <NavigationFolder />
              </div>
            </div>
            <ProductsTableFolder />
          </article>
        </Render>
      </Render>
    </Render>
  );
}
