import { CashClosing, columns } from './colunms';
import { DataTable } from './data-table';

export function TableCashClosings() {
  const dataTable: CashClosing[] = [
    {
      mmid: 'CASH005',
      closure_status: true,
      initial_cash: 450.0,
      final_cash: 0,
      opened_at: new Date('2024-10-31T14:00:00Z'),
      closed_at: null,
    },
    {
      mmid: 'CASH001',
      closure_status: false,
      initial_cash: 500.0,
      final_cash: 1200.5,
      opened_at: new Date('2024-10-30T08:30:00Z'),
      closed_at: new Date('2024-10-30T18:30:00Z'),
    },
    {
      mmid: 'CASH002',
      closure_status: false,
      initial_cash: 300.0,
      final_cash: 980.75,
      opened_at: new Date('2024-10-29T09:00:00Z'),
      closed_at: new Date('2024-10-29T17:00:00Z'),
    },
    {
      mmid: 'CASH003',
      closure_status: false,
      initial_cash: 250.0,
      final_cash: 300.25,
      opened_at: new Date('2024-10-28T10:00:00Z'),
      closed_at: new Date('2024-10-28T16:00:00Z'),
    },
    {
      mmid: 'CASH004',
      closure_status: false,
      initial_cash: 600.0,
      final_cash: 1500.0,
      opened_at: new Date('2024-10-27T11:30:00Z'),
      closed_at: new Date('2024-10-27T19:30:00Z'),
    },
  ];

  return (
    <div>
      <DataTable columns={columns} data={dataTable} />
    </div>
  );
}
