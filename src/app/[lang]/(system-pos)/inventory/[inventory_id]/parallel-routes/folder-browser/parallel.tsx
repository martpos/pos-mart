import { BarBrowse, FoldersBrowse, HeadboardBrowse } from './components';

export function ParallelFolderBrowser() {
  return (
    <div className="flex py-2 flex-col gap-5">
      <HeadboardBrowse />
      <BarBrowse />
      <FoldersBrowse />
    </div>
  );
}
