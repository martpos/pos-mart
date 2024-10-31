'use client';

import { ResponsePaginateDocumentCashRegisters } from '@/models';
import { columns } from './coloms-table';
import { DataTable } from './data-table';

export function TableCashRegisters() {
  // Data paginate cash registers
  const data: ResponsePaginateDocumentCashRegisters[] = [
    {
      name: 'Box 1',
      inventories: ['1', '2'],
      created_at: new Date('2022-01-01'),
      mmid: 'cr-1',
      updated_at: new Date('2022-01-01'),
    },
  ];

  return (
    <div>
      <DataTable
        isLoadingData={false}
        pagination={{
          canNextPage: false,
          canPrevPage: false,
          currentPage: 1,
          totalPages: 1,
        }}
        columns={columns}
        data={data}
      />
    </div>
  );
}
