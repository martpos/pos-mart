import { Render } from "@/components";
import { FolderX, Loader, SearchX } from "lucide-react";
import { FoldersMap } from "../../components/folders-map";
import { useInventoryFolders, useSearchInventoryFolders } from "@/contexts";
import { useLayoutFolder } from "../../hooks";

export function FoldersBrowse() {
  const { dataFolders, folders } = useInventoryFolders();
  const { layoutFolder } = useLayoutFolder();
  const { resultsInventoryFolders, isSearchInventoryFolders } =
    useSearchInventoryFolders();

  return (
    <>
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
    </>
  );
}
