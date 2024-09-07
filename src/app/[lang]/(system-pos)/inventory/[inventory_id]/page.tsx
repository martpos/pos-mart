import { RenderFolderHoc } from './components';
import { SplitViewLayout } from '@/components';
import { ParallelFolder, ParallelInventorySideBar } from './parallel-routes';

export default function PageInventoryId() {
  return (
    <SplitViewLayout sidebar={<ParallelInventorySideBar />}>
      <RenderFolderHoc>
        <ParallelFolder />
      </RenderFolderHoc>
    </SplitViewLayout>
  );
}
