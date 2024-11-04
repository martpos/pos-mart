'use client';

import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
  ColumnFiltersState,
  getFilteredRowModel,
  getPaginationRowModel,
} from '@tanstack/react-table';

import { Input } from '@/components/ui/input';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import React from 'react';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Filter, Settings2 } from 'lucide-react';
import { InputSearch, TableSkeleton } from '@/components';
import { useWindowSize } from 'usehooks-ts';

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  isLoadingData?: boolean;
  pagination: {
    currentPage?: number;
    totalPages?: number;
    nextPage?: () => void;
    prevPage?: () => void;
    canPrevPage?: boolean;
    canNextPage?: boolean;
  };
}

export function DataTable<TData, TValue>({
  columns,
  data,
  pagination,
  isLoadingData,
}: DataTableProps<TData, TValue>) {
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [aling, setAling] = React.useState<'end' | 'center' | 'start' | undefined>('end');
  const { width } = useWindowSize();
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      columnFilters,
    },
  });

  React.useEffect(() => {
    setAling(width < 500 ? 'start' : 'end');
  }, [width]);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex max-md:flex-col items-center gap-5">
        <InputSearch
          onSubmit={(value) => {
            // getCashRegisters({
            //   search: value,
            // });
          }}
          clear={() => {
            // getCashRegisters();
          }}
          focusStyles={false}
          placeholder="Search Box"
        />
        <div className="flex max-md:w-full items-center gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                size="lg"
                variant="outline"
                className="md:ml-auto max-md:w-full font-normal dark:bg-card bg-accent"
              >
                Filter <Filter className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align={aling}>
              <DropdownMenuLabel>Filter Box</DropdownMenuLabel>
              <Input
                placeholder="Filter name..."
                value={(table.getColumn('name')?.getFilterValue() as string) ?? ''}
                onChange={(event) => table.getColumn('name')?.setFilterValue(event.target.value)}
                className="max-w-sm"
              />
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                size="lg"
                variant="outline"
                className="md:ml-auto max-md:w-full font-normal dark:bg-card bg-accent"
              >
                View <Settings2 className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Toggle columns</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {table
                .getAllColumns()
                .filter((column) => column.getCanHide())
                .map((column) => {
                  return (
                    <DropdownMenuCheckboxItem
                      key={column.id}
                      className="capitalize"
                      checked={column.getIsVisible()}
                      onCheckedChange={(value) => column.toggleVisibility(!!value)}
                    >
                      {column.id.replace(/_/g, ' ')}
                    </DropdownMenuCheckboxItem>
                  );
                })}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {isLoadingData && <TableSkeleton />}
      {!isLoadingData && (
        <div className="rounded-md border">
          <Table>
            <TableHeader className="dark:bg-card bg-accent">
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => {
                    return (
                      <TableHead className="whitespace-nowrap" key={header.id}>
                        {header.isPlaceholder
                          ? null
                          : flexRender(header.column.columnDef.header, header.getContext())}
                      </TableHead>
                    );
                  })}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow key={row.id} data-state={row.getIsSelected() && 'selected'}>
                    {row.getVisibleCells().map((cell) => (
                      <TableCell className="whitespace-nowrap" key={cell.id}>
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={columns.length} className="h-24 text-center">
                    No results.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      )}

      <div className="flex items-center justify-end space-x-2 py-4">
        <div className="flex-1 text-sm text-muted-foreground">
          Page {pagination.currentPage ?? 1} of {pagination.totalPages ?? 1}
        </div>
        <Button
          variant="outline"
          onClick={() => pagination.prevPage && pagination.prevPage()}
          disabled={pagination.canPrevPage ? !pagination.canPrevPage : false}
        >
          Previous
        </Button>
        <Button
          variant="outline"
          onClick={() => pagination.nextPage && pagination.nextPage()}
          disabled={pagination.canNextPage ? !pagination.canNextPage : false}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
