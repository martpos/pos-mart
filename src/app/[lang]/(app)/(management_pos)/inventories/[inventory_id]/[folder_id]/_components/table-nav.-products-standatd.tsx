/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useFolderProductsStandardStore } from '@/store/products-standard';
import { ColumnFiltersState, Table } from '@tanstack/react-table';
import { Search } from 'lucide-react';
import { useParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

export function TableNavProductsStandard<TData>({
  table,
  columnFilters,
}: {
  table: Table<TData>;
  columnFilters: ColumnFiltersState;
}) {
  const { getFolderProductsStandard, refreshFolderProductsStandard } =
    useFolderProductsStandardStore();
  const searchRef = useRef<HTMLInputElement>(null);
  const { folder_id }: { folder_id: string } = useParams();
  const [searchValue, setSearchValue] = useState<string>('');

  useEffect(() => {
    if (table.getFilteredRowModel().rows.length === 0) {
      getFolderProductsStandard(folder_id, {
        search: searchRef.current?.value || '',
      });
    }
  }, [columnFilters]);

  useEffect(() => {
    if (searchValue === '') {
      refreshFolderProductsStandard(folder_id);
    }
  }, [searchValue]);

  return (
    <div className="grid grid-cols-2 md:grid-cols-7 gap-3">
      <Select defaultValue="standards" value="standards">
        <SelectTrigger className="col-span-2 bg-card xl:col-span-1">
          <SelectValue placeholder="Product Types" />
        </SelectTrigger>
        <SelectContent align="start">
          <SelectGroup>
            <SelectLabel>Product Types</SelectLabel>
            <SelectItem value="standards">Standards</SelectItem>
            <SelectItem disabled value="bulk">
              Bulk
            </SelectItem>
            <SelectItem disabled value="box-unit">
              Box Unit
            </SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <div className="relative md:col-span-3  xl:col-span-5 w-full">
        <Search className="absolute w-5 h-5 left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
        <Input
          ref={searchRef}
          value={(table.getColumn('name')?.getFilterValue() as string) ?? ''}
          onChange={(event) => {
            table.getColumn('name')?.setFilterValue(event.target.value);
            setSearchValue(event.target.value);
          }}
          type="text"
          placeholder="Search..."
          className="pl-10 bg-card w-full"
        />
      </div>
      <Button className="flex gap-1 md:col-span-2 xl:col-span-1 items-center">
        Create Product
      </Button>
    </div>
  );
}
