import { DATA_CASH_CLOSING_MOCK } from '../_data/cash-closing-mock';
import { columnsTableCashClosing } from './colunms-table-cash-closing';
import { DataTableCashClosing } from './data-table-cash-closing';

export function TableCashClosings() {
  return <DataTableCashClosing columns={columnsTableCashClosing} data={DATA_CASH_CLOSING_MOCK} />;
}
