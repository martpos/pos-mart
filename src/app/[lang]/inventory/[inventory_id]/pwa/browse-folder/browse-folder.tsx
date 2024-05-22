import { BarBrowse } from "./bar-browse";
import { FoldersBrowse } from "./folders-browse";
import HeadboardBrowse from "./headboard-browse";

export function BrowseFolder() {
  return (
    <div className="flex py-2 flex-col gap-5">
      <HeadboardBrowse />
      <BarBrowse />
      <FoldersBrowse />
    </div>
  );
}
