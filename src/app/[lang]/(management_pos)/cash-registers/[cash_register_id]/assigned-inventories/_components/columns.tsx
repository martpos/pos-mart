'use client';

import { ColumnDef } from '@tanstack/react-table';
import { ActionsColumns } from './actions-columns';

export type InventoryAssigned = {
  id: string;
  name: string;
};

export const columns: ColumnDef<InventoryAssigned>[] = [
  {
    accessorKey: 'name',
    header: 'Name',
  },
  {
    accessorKey: 'id',
    header: 'ID',
  },
  {
    id: 'actions',
    header: 'Actions',
    cell: ({ row: { original } }) => {
      return <ActionsColumns data={original} />;
    },
  },
];
