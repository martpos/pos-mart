"use client";

import { Button, H3, Render } from "@/components";
import { BreadcrumbInventory } from "./breadcrumb-inventory";
import {
  FolderX,
  Grid2X2,
  Loader,
  Rows3,
  Search,
  SearchX,
  X,
} from "lucide-react";
import { FoldersMap } from "../folders-map";
import { useInventoryFolders, useSearchInventoryFolders } from "@/contexts";
import { ModalCreateFolder } from "../modal-create-folder";
import { useLayoutFolder } from "../../hooks";
import { useForm } from "react-hook-form";

export function AllFolders() {
  const { dataFolders, folders } = useInventoryFolders();
  const { layoutFolder, switchLayoutFolder } = useLayoutFolder();
  const {
    searchInventoryFolders,
    resultsInventoryFolders,
    isSearchInventoryFolders,
    setSearchValueInventoryFolders,
    searchValueInventoryFolders,
    clearSearchInventoryFolders,
  } = useSearchInventoryFolders();
  const { register, handleSubmit } = useForm();

  return (
    <div className="w-full flex flex-col items-center">
      <div className="w-full flex flex-col bg-background sticky top-16 gap-5 py-5">
        <BreadcrumbInventory />
        <header className="flex w-full justify-between items-start">
          <div className="flex flex-col justify-start">
            <H3 className="flex items-center">
              <span>Browse this inventory</span>
            </H3>
            <p className="text-sm h-[14px] text-neutral-500">
              Open a folder to see its contents
            </p>
          </div>
        </header>
        <nav className="flex gap-3">
          <ModalCreateFolder>
            <Button className="border md:hidden" variant="secondary">
              Create Folder
            </Button>
          </ModalCreateFolder>
          <form
            onSubmit={handleSubmit(() => searchInventoryFolders())}
            className="flex h-9 w-full rounded-lg border border-input bg-transparent text-sm overflow-hidden transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
          >
            <input
              {...register("search")}
              onChange={({ target: { value } }) => {
                setSearchValueInventoryFolders(value);
              }}
              value={searchValueInventoryFolders}
              placeholder="Search for a folder or a product"
              className="w-full pl-3 h-full bg-transparent placeholder:text-muted-foreground focus:outline-none"
            />
            <Render condition={searchValueInventoryFolders !== ""}>
              <Button
                onClick={clearSearchInventoryFolders}
                type="button"
                variant="ghost"
                className="px-2 hover:bg-transparent text-neutral-500 hover:text-current"
              >
                <X className="w-5 h-5 stroke-[1.5px]" />
              </Button>
            </Render>
            <Button
              type="submit"
              variant="secondary"
              className="border-l rounded-tl-none rounded-bl-none"
            >
              <Search className="w-5 h-5 stroke-[1.5px] opacity-70" />
            </Button>
          </form>
          <Button
            onClick={switchLayoutFolder}
            className="px-[10px]"
            variant="outline"
          >
            <Render
              condition={layoutFolder === "grid"}
              failed={<Rows3 className="icon" />}
            >
              <Grid2X2 className="icon" />
            </Render>
          </Button>
        </nav>
        <Render condition={resultsInventoryFolders?.length === 0}>
          <div className="w-full flex-col gap-1 rounded-md px-5 h-[100px] flex items-center justify-center border border-dotted">
            <SearchX className="icon" />
            <span className="text-sm text-neutral-500">Without results</span>
          </div>
        </Render>
        <Render condition={isSearchInventoryFolders}>
          <div className="w-full flex-col gap-1 rounded-md px-5 h-[100px] flex items-center justify-center border border-dotted">
            <Loader className="icon animate-spin" />
            <span className="text-sm text-neutral-500">Searching folders</span>
          </div>
        </Render>
      </div>
      <Render condition={dataFolders?.folders.totalDocs === 0}>
        <div className="w-full flex-col gap-1 rounded-md px-5 h-[100px] flex items-center justify-center border border-dotted">
          <FolderX className="icon" />
          <span className="text-sm text-neutral-500">No Folders</span>
        </div>
      </Render>
      <Render condition={!isSearchInventoryFolders}>
        <FoldersMap
          layout={layoutFolder}
          folders={resultsInventoryFolders ?? folders}
        />
      </Render>
    </div>
  );
}
