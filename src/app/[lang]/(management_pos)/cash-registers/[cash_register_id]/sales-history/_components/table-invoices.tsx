import { Invoice, InvoiceStatus, PaymentMethod } from './types-invoices';
import { columns } from './colunms';
import { DataTable } from './data-table';

export function TableInvoices() {
  const invoices: Invoice[] = [
    {
      mmid: '1',
      invoice_number: 'INV-1001',
      issue_date: new Date('2024-01-01'),
      total_money: 500.0,
      money_received: 600.0,
      change_given: 100.0,
      payment_method: PaymentMethod.Cash,
      total_items: 5,
      invoice_status: InvoiceStatus.Paid,
      cash_register_id: 'CR123',
      branch_id: 'BR001',
      employee_id: 'EMP001',
      business_id: null,
      cash_closing_id: 'CC001',
      created_at: new Date('2024-01-01T10:00:00Z'),
      updated_at: new Date('2024-01-01T12:00:00Z'),
      profit: 200.0,
      profit_plus_taxes: 250.0,
      taxes_amount: 50.0,
      subtotal: 450.0,
      losses: 0.0,
      account_id: 'ACC001',
    },
    {
      mmid: '2',
      invoice_number: 'INV-1002',
      issue_date: new Date('2024-02-01'),
      total_money: 300.0,
      money_received: 300.0,
      change_given: 0.0,
      payment_method: PaymentMethod.CreditCard,
      total_items: 3,
      invoice_status: InvoiceStatus.Pending,
      cash_register_id: 'CR124',
      branch_id: null,
      employee_id: null,
      business_id: 'BUS001',
      cash_closing_id: 'CC002',
      created_at: new Date('2024-02-01T11:00:00Z'),
      updated_at: new Date('2024-02-01T11:30:00Z'),
      profit: 120.0,
      profit_plus_taxes: 150.0,
      taxes_amount: 30.0,
      subtotal: 270.0,
      losses: 0.0,
      account_id: 'ACC002',
    },
    {
      mmid: '3',
      invoice_number: 'INV-1003',
      issue_date: new Date('2024-03-01'),
      total_money: 800.0,
      money_received: 1000.0,
      change_given: 200.0,
      payment_method: PaymentMethod.BankTransfer,
      total_items: 10,
      invoice_status: InvoiceStatus.Unpaid,
      cash_register_id: 'CR125',
      branch_id: null,
      employee_id: 'EMP002',
      business_id: 'BUS002',
      cash_closing_id: 'CC003',
      created_at: new Date('2024-03-01T09:30:00Z'),
      updated_at: new Date('2024-03-01T10:00:00Z'),
      profit: 350.0,
      profit_plus_taxes: 420.0,
      taxes_amount: 70.0,
      subtotal: 730.0,
      losses: 0.0,
      account_id: 'ACC003',
    },
  ];

  return (
    <div>
      <DataTable columns={columns} data={invoices} />
    </div>
  );
}
