'use client';

import { InputSearch } from '@/components';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useProductsByFolderStore } from '@/store';
import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { Filter, Settings2 } from 'lucide-react';
import { useParams } from 'next/navigation';
import * as React from 'react';
import { useWindowSize } from 'usehooks-ts';
import { TableSkeleton } from '../table-skeleton';

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  isLoadingData: boolean;
  pagination: {
    currentPage: number;
    totalPages: number;
    nextPage: () => void;
    prevPage: () => void;
    canPrevPage: boolean;
    canNextPage: boolean;
  };
}

export function DataTable<TData, TValue>({
  columns,
  data,
  pagination,
  isLoadingData,
}: DataTableProps<TData, TValue>) {
  const { getProductsStandard } = useProductsByFolderStore();
  const { folder_id }: { folder_id: string } = useParams();
  const { width } = useWindowSize();
  const [aling, setAling] = React.useState<'end' | 'center' | 'start' | undefined>('end');
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [globalFilter, setGlobalFilter] = React.useState('');
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({
    category: false,
    low_stock_threshold: false,
    initial_price: false,
    final_price: false,
  });

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    globalFilterFn: (row, _columnId, filterValue) => {
      const nameValue = row.getValue('name');
      const barcodeValue = row.getValue('barcode');
      const nameMatch =
        typeof nameValue === 'string' &&
        nameValue.toLowerCase().includes(filterValue.toLowerCase());
      const barcodeMatch =
        typeof barcodeValue === 'string' &&
        barcodeValue.toLowerCase().includes(filterValue.toLowerCase());
      return nameMatch || barcodeMatch;
    },
    state: {
      sorting,
      columnFilters,
      globalFilter,
      columnVisibility,
    },
  });

  React.useEffect(() => {
    setAling(width < 500 ? 'start' : 'end');
  }, [width]);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex max-md:flex-col items-center gap-3">
        <InputSearch
          onSubmit={(search) => {
            getProductsStandard(folder_id, { search });
          }}
          clear={() => {
            getProductsStandard(folder_id);
          }}
          placeholder="Search product"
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
              <DropdownMenuLabel>Filter Product</DropdownMenuLabel>
              <Input
                placeholder="Filter name or barcode..."
                value={globalFilter}
                onChange={(event) => setGlobalFilter(event.target.value)}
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
        <div className="rounded-md overflow-hidden border">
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
              {table.getRowModel()?.rows?.length ? (
                table?.getRowModel()?.rows.map((row) => (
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
          Page {pagination.currentPage} of {pagination.totalPages}
        </div>
        <Button
          variant="outline"
          onClick={() => pagination.prevPage()}
          disabled={!pagination.canPrevPage}
        >
          Previous
        </Button>
        <Button
          variant="outline"
          onClick={() => pagination.nextPage()}
          disabled={!pagination.canNextPage}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
