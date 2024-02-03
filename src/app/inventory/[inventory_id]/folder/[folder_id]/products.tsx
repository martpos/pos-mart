"use client";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TypeFetchProducts, TypeProduct } from "@/types/product";
import { ScrollArea } from "@radix-ui/react-scroll-area";
import { Folder, MoreHorizontal, MoreVertical } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import React from "react";
import { Dropdown } from "react-day-picker";

interface Props {
  dataProducts: TypeFetchProducts | undefined;
  products: TypeProduct[] | undefined;
}

export function Products({ dataProducts, products }: Props) {
  const { push } = useRouter();
  const params: any = useParams();

  return (
    <div className="p-3 w-full">
      <div className="w-full py-3 flex justify-between items-center gap-3">
        <Input placeholder="Filter Products..." />
        <Button asChild>
          <Link
            href={`/inventory/${params.inventory_id}/folder/${params.folder_id}/product/new`}
          >
            Create Product
          </Link>
        </Button>
      </div>
      <div className="h-[665px] overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Code</TableHead>
              <TableHead>Final Price</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products?.map((product: TypeProduct) => (
              <TableRow className="h-[55px]" key={product._id}>
                <TableCell className="first-letter:uppercase">
                  {product.name}
                </TableCell>
                <TableCell>{product.code}</TableCell>
                <TableCell>{product.final_price}</TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger>
                    <TableCell>
                      <MoreHorizontal></MoreHorizontal>
                    </TableCell>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem>See</DropdownMenuItem>
                    <DropdownMenuItem>Edit</DropdownMenuItem>
                    <DropdownMenuItem>Delete</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <div className="h-[50px] items-center p-3 flex justify-between">
        <p className="text-neutral-500 text-sm">
          Page {dataProducts?.page} of {dataProducts?.totalPages}
        </p>
        <div className="flex gap-3 h-full items-center">
          <Button
            disabled={dataProducts?.page === 1}
            variant="outline"
            size="sm"
          >
            Back
          </Button>
          <Button variant="outline" size="sm">
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
