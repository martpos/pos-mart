import { RenderFolderHoc } from './components';
import { LayoutSideBarContent } from '@/components';
import { ParallelFolder, ParallelInventorySideBar } from './parallel-routes';

export default function PageInventoryId() {
  return (
    <LayoutSideBarContent sidebar={<ParallelInventorySideBar />}>
      <RenderFolderHoc>
        <ParallelFolder />
      </RenderFolderHoc>
    </LayoutSideBarContent>
  );
}
