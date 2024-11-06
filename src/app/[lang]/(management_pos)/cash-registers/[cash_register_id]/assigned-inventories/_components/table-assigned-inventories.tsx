/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { useInventoriesStore } from '@/store';
import { columns, InventoryAssigned } from './columns';
import { DataTable } from './data-table';
import { useEffect, useState } from 'react';
import { getMultipleInventories } from '@/services';
import { inventory } from '@/models';
import { useACashRegisterStore } from '@/store/cash-registers';

export function TableAssignedInventories() {
  const { getInventories, dataInventories } = useInventoriesStore();
  const { cashRegister } = useACashRegisterStore();

  const [inventoriesAssing, setInventoriesAssing] = useState<Pick<inventory, 'uuid' | 'name'>[]>(
    [],
  );

  let assignInventories: string[] = cashRegister?.inventories || [];

  useEffect(() => {
    async function get() {
      const data = await getMultipleInventories(assignInventories);
      setInventoriesAssing(data.inventory);
    }
    get();
  }, [assignInventories]);

  useEffect(() => {
    if (dataInventories === undefined) {
      getInventories();
    }
  }, [dataInventories]);

  const dataTable: InventoryAssigned[] = inventoriesAssing?.map((inv) => {
    return {
      id: inv.uuid,
      name: inv.name,
    };
  });

  return (
    <div>
      <DataTable columns={columns} data={dataTable} />
    </div>
  );
}
