'use client';

import { DocumentPaginationProductStandardResponse } from '@/models/services';
import { ColumnDef } from '@tanstack/react-table';
import { ArrowUpDown, Tag } from 'lucide-react';
import Image from 'next/image';
import { Actions } from './actions-table-colunms';
import { Badge } from '@/components/ui/badge';
import { TimeAgo } from '@/components/time-ago';

export type PaginationProductStandard = DocumentPaginationProductStandardResponse;

export const columnsTableProductsStandard: ColumnDef<DocumentPaginationProductStandardResponse>[] =
  [
    {
      accessorKey: 'main_image',
      header: 'Image',
      cell: ({ row }) => {
        interface Image {
          url: string;
          id: string;
        }
        const main_image = row.getValue('main_image') as Image | null;
        if (main_image) {
          return (
            <Image
              className="rounded-md"
              src={main_image.url}
              alt="Main Image Product"
              width={35}
              height={35}
              quality={100}
            />
          );
        }
        return (
          <div className="w-[35px] flex items-center justify-center h-[35px] bg-muted rounded-md">
            <Tag className="w-3 h-3 stroke-1" />
          </div>
        );
      },
    },
    {
      accessorKey: 'name',
      header: 'Name',
    },
    {
      accessorKey: 'category',
      header: 'Category',
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => {
        const status = String(row.getValue('status'));
        return <Badge variant="secondary">{status}</Badge>;
      },
    },
    {
      accessorKey: 'barcode',
      header: 'Barcode',
    },
    {
      accessorKey: 'initial_price',
      header: ({ column }) => {
        return (
          <div
            className="flex cursor-pointer hover:text-foreground"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          >
            Initial Price
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </div>
        );
      },
      cell: ({ row }) => {
        const amount = parseFloat(row.getValue('initial_price'));
        const formatted = new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
        }).format(amount);

        return <div className="">{formatted}</div>;
      },
    },
    {
      accessorKey: 'final_price',
      header: ({ column }) => {
        return (
          <div
            className="flex cursor-pointer hover:text-foreground"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          >
            Final Price
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </div>
        );
      },
      cell: ({ row }) => {
        const final_price = Number(row.getValue('final_price'));
        const formatted = new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
        }).format(final_price);

        return formatted;
      },
    },
    {
      accessorKey: 'final_price_plus_iva',
      header: ({ column }) => {
        return (
          <div
            className="flex cursor-pointer hover:text-foreground"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          >
            Final Price + IVA
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </div>
        );
      },
      cell: ({ row }) => {
        const final_price = Number(row.getValue('final_price_plus_iva'));
        const formatted = new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
        }).format(final_price);

        return <div className="text-green-500">{formatted}</div>;
      },
    },
    {
      accessorKey: 'iva',
      header: 'Iva',
      cell: ({ row }) => {
        const iva = Number(row.getValue('iva'));
        return <div>{iva}%</div>;
      },
    },
    {
      accessorKey: 'available_quantity',
      header: ({ column }) => {
        return (
          <div
            className="flex cursor-pointer hover:text-foreground"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          >
            Quantity
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </div>
        );
      },
    },
    {
      accessorKey: 'low_stock_threshold',
      header: 'Low Stock',
    },
    {
      accessorKey: 'created_at',
      cell: ({ row }) => {
        const created_at = String(row.getValue('created_at'));
        return (
          <>
            <TimeAgo dateString={created_at} /> ago
          </>
        );
      },
      header: ({ column }) => {
        return (
          <div
            className="flex cursor-pointer hover:text-foreground"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          >
            Create At
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </div>
        );
      },
    },
    {
      id: 'actions',
      cell: ({ row }) => {
        const product = row.original;
        return <Actions product={product} />;
      },
    },
  ];
