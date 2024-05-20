"use client";

import Image from "next/image";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Button, Render } from "@/components";
import { TimeAgo } from "@/components/time-ago";
import { useManyBasicProductsFolder } from "@/contexts/basic-product/many-basic-products-from-an-folder";
import { FormatPrice, formatDateToMonthDayYear } from "@/utilities";
import { Loader2, MoreHorizontal, Tag } from "lucide-react";

export function BasicProductsRender() {
  const { basicProducts, loadingBasicProducts } = useManyBasicProductsFolder();

  return (
    <Render
      condition={!loadingBasicProducts}
      failed={
        <div className="w-full h-[400px] flex justify-center items-center">
          <Loader2 className="stroke-1 animate-spin" />
        </div>
      }
    >
      <Render
        condition={basicProducts?.totalDocs !== 0}
        failed={
          <span className="w-full flex items-center justify-center h-[300px] text-sm text-neutral-500">
            No products
          </span>
        }
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Image</TableHead>
              <TableHead className="whitespace-nowrap min-w-[300px] text-nowrap">
                Name
              </TableHead>
              <TableHead>Price</TableHead>
              <TableHead className="min-w-[100px]">Created ago</TableHead>
              <TableHead className="min-w-[100px]">Last update</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {basicProducts?.docs &&
              basicProducts?.docs?.map((p) => {
                return (
                  <TableRow key={p?.uuid}>
                    <TableCell>
                      {p?.picture.url ? (
                        <Image
                          className="rounded-md bg-muted border"
                          src={p?.picture?.url}
                          alt="product name"
                          height={50}
                          width={50}
                        />
                      ) : (
                        <span className="w-[50px] h-[50px] flex items-center border justify-center bg-muted rounded-md">
                          <Tag className="icon" />
                        </span>
                      )}
                    </TableCell>
                    <TableCell>{p?.name}</TableCell>
                    <TableCell>{FormatPrice(p?.price ?? 0)}</TableCell>
                    <TableCell>
                      <TimeAgo dateString={p?.createdAt} />
                    </TableCell>
                    <TableCell>
                      {formatDateToMonthDayYear(p?.updatedAt)}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="px-3">
                            <MoreHorizontal className="icon" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>Edit</DropdownMenuItem>
                          <DropdownMenuItem>Delete</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })}
          </TableBody>
        </Table>
      </Render>
    </Render>
  );
}
