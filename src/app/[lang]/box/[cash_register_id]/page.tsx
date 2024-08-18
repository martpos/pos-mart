'use client';

import {
  SplitView,
  SplitViewButtonBack,
  SplitViewContent,
  SplitViewSBHeader,
  SplitViewSideBar,
  SplitViewTrigger,
} from '@/components/split-view';
import { Box } from './taps/box';
import { useACashRegister } from '@/contexts/cash-registers/a-cash-register';
import { Render } from '@/components';
import { Loader2 } from 'lucide-react';

export default function Page() {
  const { aCashRegister } = useACashRegister();

  return (
    <Render
      condition={aCashRegister !== undefined}
      failed={
        <div className="w-full text-muted-foreground gap-1 flex-col h-[400px] flex justify-center items-center">
          <Loader2 className="animate-spin w-4 h-4" />
        </div>
      }
    >
      <SplitView title={aCashRegister?.name} defaultValue="box">
        <SplitViewSideBar>
          <SplitViewButtonBack path="/box">Cash Registers</SplitViewButtonBack>
          <SplitViewSBHeader>{aCashRegister?.name}</SplitViewSBHeader>
          <SplitViewTrigger value="box">Box</SplitViewTrigger>
          <SplitViewTrigger value="assigned-inventories">Assigned inventories</SplitViewTrigger>
          <SplitViewTrigger disabled>Cash closings</SplitViewTrigger>
          <SplitViewTrigger disabled>Invoices</SplitViewTrigger>
          <SplitViewTrigger disabled>Products Sold</SplitViewTrigger>
          <SplitViewTrigger disabled>Configuration</SplitViewTrigger>
        </SplitViewSideBar>
        <SplitViewContent value="assigned-inventories"></SplitViewContent>
        <SplitViewContent value="box">
          <Box />
        </SplitViewContent>
      </SplitView>
    </Render>
  );
}
