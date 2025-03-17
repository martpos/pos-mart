import { DATA_ASSIGNED_INVENTORIES_MOCK } from '../_data/assigned-inventories-data';
import { columnsTableAssignedInventories } from './columns-table-assigned-inventories';
import { DataTableAssignedInventories } from './data-table-assigned-inventories';

export function TableAssignedInventories() {
  return (
    <DataTableAssignedInventories
      columns={columnsTableAssignedInventories}
      data={DATA_ASSIGNED_INVENTORIES_MOCK}
    />
  );
}
