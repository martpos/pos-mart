'use client';

import { DATA_PRODUCTS_STANDARD_MOCK } from '../_data';
import { columnsTableProductsStandard } from './colunms-table-products-standard';
import { DataTable } from './data-table-products-standard';

export function TableProductsStandards() {
  return (
    <div>
      <DataTable columns={columnsTableProductsStandard} data={DATA_PRODUCTS_STANDARD_MOCK} />
    </div>
  );
}
