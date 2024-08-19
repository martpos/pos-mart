import { Render } from '@/components';
import {
  SplitView,
  SplitViewButtonBack,
  SplitViewContent,
  SplitViewDescription,
  SplitViewSBHeader,
  SplitViewSideBar,
  SplitViewTitle,
  SplitViewTrigger,
} from '@/components/split-view';
import { Loader2 } from 'lucide-react';
import { Configurations } from './taps';
import { Box } from './taps/box';
import { getACashRegisterService } from '@/services';

export default async function Page({ params }: { params: { cash_register_id: string } }) {
  const data = await getACashRegisterService(params.cash_register_id);
  const aCashRegister = data.cash_register;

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
          <SplitViewSBHeader>
            <SplitViewTitle>Manage</SplitViewTitle>
            <SplitViewDescription>{aCashRegister?.name}</SplitViewDescription>
          </SplitViewSBHeader>
          <SplitViewTrigger value="box">Box</SplitViewTrigger>
          <SplitViewTrigger value="assigned-inventories">Assigned inventories</SplitViewTrigger>
          <SplitViewTrigger value="cash-closings">Cash closings</SplitViewTrigger>
          <SplitViewTrigger value="invoices">Invoices</SplitViewTrigger>
          <SplitViewTrigger value="products-sold">Products Sold</SplitViewTrigger>
          <SplitViewTrigger value="configurations">Configurations</SplitViewTrigger>
        </SplitViewSideBar>
        <SplitViewContent value="cash-closings">
          <div className="w-full text-muted-foreground gap-1 flex-col h-[400px] flex justify-center items-center">
            <p className="text-sm">There are still no reports of cash closings</p>
          </div>
        </SplitViewContent>
        <SplitViewContent value="invoices">
          <div className="w-full text-muted-foreground gap-1 flex-col h-[400px] flex justify-center items-center">
            <p className="text-sm">No invoices have been generated in this inventory</p>
          </div>
        </SplitViewContent>
        <SplitViewContent value="products-sold">
          <div className="w-full text-muted-foreground gap-1 flex-col h-[400px] flex justify-center items-center">
            <p className="text-sm">No products have been sold in this box</p>
          </div>
        </SplitViewContent>
        <SplitViewContent value="assigned-inventories">
          <div className="w-full text-muted-foreground gap-1 flex-col h-[400px] flex justify-center items-center">
            <p className="text-sm">No Assigned inventories</p>
          </div>
        </SplitViewContent>
        <SplitViewContent value="box">
          <Box aCashRegister={aCashRegister} />
        </SplitViewContent>
        <SplitViewContent value="configurations">
          <Configurations aCashRegister={aCashRegister} />
        </SplitViewContent>
      </SplitView>
    </Render>
  );
}
