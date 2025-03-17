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
import clsx from 'clsx';
import { Search, X } from 'lucide-react';
import { useParams, useSearchParams } from 'next/navigation';
import { useQueryState } from 'nuqs';
import { useEffect, useRef, useState } from 'react';
import { DialogCreateProductStandard } from './dialog-create-product-standar';
import { DrawerCreateProductStandard } from './drawer-create-product-standard';
import { useWindowSize } from 'usehooks-ts';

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
  const [isOpenDialogCreatePS, setIsOpenDialogCreatePS] = useState(false);
  const [search, setSearch] = useQueryState('search');
  const searchParams = useSearchParams();
  const page = Number(searchParams.get('page')) || 1;
  const { width } = useWindowSize();

  useEffect(() => {
    if (search?.length === 0 && search !== null) {
      setSearch(null);
    }
  }, [search]);

  useEffect(() => {
    if (search && table.getFilteredRowModel().rows.length === 0) {
      getFolderProductsStandard(folder_id, {
        search: searchRef.current?.value || '',
      });
    }
  }, [search, columnFilters]);

  useEffect(() => {
    if (search?.length === 0 && search !== null) {
      refreshFolderProductsStandard(folder_id, { page });
      setSearch(null);
    }
    table.getColumn('name')?.setFilterValue(search);
  }, [search]);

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
          value={search || ''}
          onChange={(event) => {
            setSearch(event.target.value);
          }}
          type="text"
          placeholder="Search..."
          className={clsx('pl-10 bg-card w-full', {
            'pr-10': search !== '' || search !== null,
          })}
        />
        {search && search?.length > 0 && (
          <Button
            size="icon"
            className="h-7 w-7 flex items-center justify-center absolute cursor-pointer right-2 top-1/2 transform -translate-y-1/2 text-muted-foreground"
            variant="ghost"
            onClick={() => {
              getFolderProductsStandard(folder_id, {
                page,
              });
              setSearch(null);
              if (searchRef.current) {
                searchRef.current.focus();
              }
            }}
          >
            <X />
          </Button>
        )}
      </div>
      {width > 768 ? (
        <DialogCreateProductStandard
          isOpenDialog={isOpenDialogCreatePS}
          setIsOpenDialog={setIsOpenDialogCreatePS}
        />
      ) : (
        <DrawerCreateProductStandard
          isOpenDrawer={isOpenDialogCreatePS}
          setIsOpenDrawer={setIsOpenDialogCreatePS}
        />
      )}
    </div>
  );
}
