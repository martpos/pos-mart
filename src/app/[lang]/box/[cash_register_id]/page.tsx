import {
  SplitView,
  SplitViewButtonBack,
  SplitViewContent,
  SplitViewDescription,
  SplitViewSBHeader,
  SplitViewSeparator,
  SplitViewSideBar,
  SplitViewTitle,
  SplitViewTrigger,
} from '@/components/compounds/split-view';
import { getACashRegisterService } from '@/services';
import { NotFount } from './not-fount';
import { Configurations } from './components/taps';
import { AssignedInventories } from './components/taps/assigned-inventories';
import { Box } from './components/taps/box';
import { NoContentessage } from './components';

export default async function PageMangeBox({ params }: { params: { cash_register_id: string } }) {
  const data = await getACashRegisterService(params.cash_register_id);
  const aCashRegister = data?.cash_register;

  if (data?.code === 404) {
    return <NotFount />;
  }

  if (!aCashRegister) {
    return <NotFount />;
  }

  return (
    <SplitView title={aCashRegister?.name} defaultValue="box">
      <SplitViewSideBar>
        <SplitViewButtonBack path="/box">Cash Registers</SplitViewButtonBack>
        <SplitViewSBHeader>
          <SplitViewTitle>Manage</SplitViewTitle>
          <SplitViewDescription>{aCashRegister?.name}</SplitViewDescription>
        </SplitViewSBHeader>
        <SplitViewSeparator />
        <SplitViewTrigger value="box">Box</SplitViewTrigger>
        <SplitViewTrigger value="assigned-inventories">Assigned inventories</SplitViewTrigger>
        <SplitViewTrigger value="cash-closings">Cash closings</SplitViewTrigger>
        <SplitViewTrigger value="invoices">Invoices</SplitViewTrigger>
        <SplitViewTrigger value="products-sold">Products Sold</SplitViewTrigger>
        <SplitViewTrigger value="configurations">Configurations</SplitViewTrigger>
      </SplitViewSideBar>
      <SplitViewContent value="cash-closings">
        <NoContentessage>There are still no reports of cash closings</NoContentessage>
      </SplitViewContent>
      <SplitViewContent value="invoices">
        <NoContentessage>No invoices have been generated in this inventory</NoContentessage>
      </SplitViewContent>
      <SplitViewContent value="products-sold">
        <NoContentessage>No products have been sold in this box</NoContentessage>
      </SplitViewContent>
      <SplitViewContent value="assigned-inventories">
        <AssignedInventories aCashRegister={aCashRegister} />
      </SplitViewContent>
      <SplitViewContent value="box">
        <Box aCashRegister={aCashRegister} />
      </SplitViewContent>
      <SplitViewContent value="configurations">
        <Configurations aCashRegister={aCashRegister} />
      </SplitViewContent>
    </SplitView>
  );
}
