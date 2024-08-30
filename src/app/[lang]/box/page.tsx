import {
  SplitView,
  SplitViewContent,
  SplitViewSBHeader,
  SplitViewSideBar,
  SplitViewTitle,
  SplitViewTrigger,
} from '@/components/compounds/split-view';
import { Boxes } from './components';

export default function PageCashRegisters() {
  return (
    <SplitView defaultValue="boxes">
      <SplitViewSideBar>
        <SplitViewSBHeader>
          <SplitViewTitle>Cash Registers</SplitViewTitle>
        </SplitViewSBHeader>
        <SplitViewTrigger value="boxes">Boxes</SplitViewTrigger>
        <SplitViewTrigger disabled>Cash Closings</SplitViewTrigger>
        <SplitViewTrigger disabled>Products Sold</SplitViewTrigger>
      </SplitViewSideBar>
      <SplitViewContent value="boxes">
        <Boxes />
      </SplitViewContent>
    </SplitView>
  );
}
