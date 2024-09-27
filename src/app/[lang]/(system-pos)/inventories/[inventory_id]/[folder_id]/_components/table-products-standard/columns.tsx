import { DocumentPaginationProductStandardResponse } from '@/models';
import { ColumnDef } from '@tanstack/react-table';
import { ArrowUpDown, MoreHorizontal, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge, TimeAgo } from '@/components';
import Image from 'next/image';

export type PaginationProductStandard = DocumentPaginationProductStandardResponse;

export const columns: ColumnDef<DocumentPaginationProductStandardResponse>[] = [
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
        maximumFractionDigits: 0,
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

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => navigator.clipboard.writeText(product.barcode)}>
              Copy Barcode
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>View Product</DropdownMenuItem>
            <DropdownMenuItem>Edit Product</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
