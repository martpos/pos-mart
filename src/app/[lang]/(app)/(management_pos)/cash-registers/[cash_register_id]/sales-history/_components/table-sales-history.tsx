import { DATA_INVOICES_MOCK } from '../_data/data-invoices';
import { columnsTableSalesHistory } from './colunms-table-sales-history';
import { DataTableSalesHistory } from './data-table-sales-history';

export function TableInvoices() {
  return <DataTableSalesHistory columns={columnsTableSalesHistory} data={DATA_INVOICES_MOCK} />;
}
