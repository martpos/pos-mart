'use client';

import { useCashRegistersStore } from '@/store/cash-registers';
import { columns } from './coloms-table';
import { DataTable } from './data-table';

export function TableCashRegisters() {
  const { cashRegisters, isLoadingCashRegisters, dataCashRegisters } = useCashRegistersStore();

  return (
    <DataTable
      isLoadingData={isLoadingCashRegisters}
      pagination={{
        canNextPage: dataCashRegisters?.data?.pagination?.can_next_page,
        canPrevPage: dataCashRegisters?.data?.pagination?.can_prev_page,
        currentPage: dataCashRegisters?.data?.pagination?.current_page,
        totalPages: dataCashRegisters?.data?.pagination?.total_page,
      }}
      columns={columns}
      data={dataCashRegisters?.code === 404 ? [] : cashRegisters?.docs || []}
    />
  );
}
