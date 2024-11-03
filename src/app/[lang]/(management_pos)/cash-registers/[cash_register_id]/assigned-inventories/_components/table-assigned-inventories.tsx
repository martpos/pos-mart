import { columns, InventoryAssigned } from './columns';
import { DataTable } from './data-table';

export function TableAssignedInventories() {
  const dataTable: InventoryAssigned[] = [
    {
      id: '1',
      name: 'Inventory 1',
    },
    {
      id: '2',
      name: 'Inventory 2',
    },
    {
      id: '3',
      name: 'Inventory 3',
    },
    {
      id: '4',
      name: 'Inventory 4',
    },
  ];

  return (
    <div>
      <DataTable columns={columns} data={dataTable} />
    </div>
  );
}
