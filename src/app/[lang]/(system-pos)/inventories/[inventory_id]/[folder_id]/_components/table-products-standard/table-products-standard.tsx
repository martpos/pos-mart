'use client';

import { useProductsByFolderStore } from '@/store';
import { columns } from './columns';
import { DataTable } from './data-table';

export function TableProductsStandard() {
  const { productsStandard } = useProductsByFolderStore();

  return <div className="">{productsStandard && <DataTable columns={columns} data={productsStandard} />}</div>;
}
