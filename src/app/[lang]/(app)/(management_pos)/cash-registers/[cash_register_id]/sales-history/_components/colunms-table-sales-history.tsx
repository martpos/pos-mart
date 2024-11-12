'use client';

import { TimeAgo } from '@/components/time-ago';
import { Badge } from '@/components/ui/badge';
import { FormatPrice } from '@/utilities/format-price';
import { ColumnDef } from '@tanstack/react-table';
import { Invoice } from '../_types/types-invoices';
import { InvoiceStatus } from '@/models/services/invoices';

export const columnsTableSalesHistory: ColumnDef<Invoice>[] = [
  {
    accessorKey: 'invoice_number',
    header: 'Invoice Number',
  },
  {
    accessorKey: 'issue_date',
    header: 'Issue Date',
    cell: ({ row }) => {
      const issue_date: Date = row.getValue('issue_date');
      return <TimeAgo dateString={issue_date.toISOString()} />;
    },
  },
  {
    accessorKey: 'total_money',
    header: 'Total Money',
    cell: ({ row }) => FormatPrice(row.getValue('total_money')),
  },
  {
    accessorKey: 'money_received',
    header: 'Money Received',
    cell: ({ row }) => FormatPrice(row.getValue('money_received')),
  },
  {
    accessorKey: 'change_given',
    header: 'Change Given',
    cell: ({ row }) => FormatPrice(row.getValue('change_given')),
  },
  {
    accessorKey: 'payment_method',
    header: 'Payment Method',
  },
  {
    accessorKey: 'total_items',
    header: 'Total Items',
  },
  {
    accessorKey: 'invoice_status',
    header: 'Invoice Status',
    cell: ({ row }) => {
      const status: InvoiceStatus = row.getValue('invoice_status');
      return (
        <Badge variant={status === InvoiceStatus.Paid ? 'default' : 'outline'}>{status}</Badge>
      );
    },
  },
  {
    accessorKey: 'profit',
    header: 'Profit',
    cell: ({ row }) => FormatPrice(row.getValue('profit')),
  },
  {
    accessorKey: 'profit_plus_taxes',
    header: 'Profit + Taxes',
    cell: ({ row }) => FormatPrice(row.getValue('profit_plus_taxes')),
  },
  {
    accessorKey: 'taxes_amount',
    header: 'Taxes Amount',
    cell: ({ row }) => FormatPrice(row.getValue('taxes_amount')),
  },
  {
    accessorKey: 'subtotal',
    header: 'Subtotal',
    cell: ({ row }) => FormatPrice(row.getValue('subtotal')),
  },
  {
    accessorKey: 'losses',
    header: 'Losses',
    cell: ({ row }) => FormatPrice(row.getValue('losses')),
  },
];
