'use client';

import { TimeAgo } from '@/components/time-ago';
import { Badge } from '@/components/ui/badge';
import { FormatPrice } from '@/utilities/format-price';
import { ColumnDef } from '@tanstack/react-table';

export interface CashClosing {
  mmid: string;
  closure_status: boolean;
  initial_cash: number;
  final_cash: number;
  opened_at: Date;
  closed_at: Date | null;
}

export const columnsTableCashClosing: ColumnDef<CashClosing>[] = [
  {
    accessorKey: 'closure_status',
    header: 'Closure Status',
    cell: ({ row }) => {
      const closure_status: boolean = row.getValue('closure_status');
      return (
        <Badge variant={closure_status ? 'default' : 'outline'}>
          {closure_status ? 'Open' : 'Close'}
        </Badge>
      );
    },
  },
  {
    accessorKey: 'initial_cash',
    header: 'Initial Cash',
    cell: ({ row }) => {
      const initial_cash: number = row.getValue('initial_cash');
      return FormatPrice(initial_cash);
    },
  },
  {
    accessorKey: 'final_cash',
    header: 'Final Cash',
    cell: ({ row }) => {
      const final_cash: number = row.getValue('final_cash');
      return FormatPrice(final_cash);
    },
  },

  {
    accessorKey: 'opened_at',
    header: 'Opened At',
    cell: ({ row }) => {
      const opened_at: string = row.getValue('opened_at');
      return (
        <>
          Open <TimeAgo dateString={opened_at} /> ago
        </>
      );
    },
  },
  {
    accessorKey: 'closed_at',
    header: 'Closed At',
    cell: ({ row }) => {
      const closed_at: string = row.getValue('closed_at');
      return (
        <>
          Close <TimeAgo dateString={closed_at} /> ago
        </>
      );
    },
  },
];
