'use client';

import { TimeAgo } from '@/components';
import { ResponsePaginateDocumentCashRegisters } from '@/models';
import { ColumnDef } from '@tanstack/react-table';
import { ActionsColunms } from './actions-colunms';

export const columns: ColumnDef<ResponsePaginateDocumentCashRegisters>[] = [
  {
    accessorKey: 'name',
    header: 'Name',
  },
  {
    accessorKey: 'inventories',
    header: 'Inventories',
    cell: ({ row }) => {
      const inventories: string[] = row.getValue('inventories');
      return inventories.length;
    },
  },
  {
    accessorKey: 'created_at',
    header: 'Created At',
    cell: ({ row }) => {
      const createdAt = String(row.getValue('created_at'));
      return (
        <>
          <TimeAgo dateString={createdAt} /> ago
        </>
      );
    },
  },
  {
    accessorKey: 'updated_at',
    header: 'Updated At',
    cell: ({ row }) => {
      const createdAt = String(row.getValue('created_at'));
      return (
        <>
          <TimeAgo dateString={createdAt} /> ago
        </>
      );
    },
  },
  {
    id: 'actions',
    header: 'Actions',
    cell: ({ row }) => {
      return <ActionsColunms data={row.original} />;
    },
  },
];
