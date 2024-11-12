'use client';

import { ColumnDef } from '@tanstack/react-table';
import { ActionsColumnsTableAssignedInventories } from './actions-colunms-table-assigned-inventories';

export type InventoryAssigned = {
  id: string;
  name: string;
};

export const columnsTableAssignedInventories: ColumnDef<InventoryAssigned>[] = [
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
      return <ActionsColumnsTableAssignedInventories data={original} />;
    },
  },
];
