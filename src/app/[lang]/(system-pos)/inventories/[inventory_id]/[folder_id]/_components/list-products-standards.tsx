'use client';

import { ScrollArea, ScrollBar } from '@/components';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useProductsByFolderStore } from '@/store';
import { Tag } from 'lucide-react';
import Image from 'next/image';

export function ListProductsStandards() {
  const { productsStandard } = useProductsByFolderStore();
  return (
    <ScrollArea className="min-w-full">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Image</TableHead>
            <TableHead>Name</TableHead>
            <TableHead className="whitespace-nowrap text-right">Final Price</TableHead>
            <TableHead className="whitespace-nowrap text-center">Iva</TableHead>
            <TableHead></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {productsStandard &&
            productsStandard.map((product) => {
              return (
                <TableRow key={product.mmid}>
                  <TableCell>
                    {product.main_image && (
                      <Image
                        className="rounded-md"
                        src={product.main_image.url}
                        alt={product.name}
                        width={35}
                        height={35}
                        quality={100}
                      />
                    )}
                    {!product.main_image && (
                      <div className="w-[35px] flex items-center justify-center h-[35px] bg-muted rounded-md">
                        <Tag className="w-3 h-3 stroke-1" />
                      </div>
                    )}
                  </TableCell>
                  <TableCell>{product.name}</TableCell>
                  <TableCell className="whitespace-nowrap text-right text-green-500">{product.final_price}$</TableCell>
                  <TableCell className="whitespace-nowrap text-center">{product.iva}%</TableCell>
                  <TableCell></TableCell>
                </TableRow>
              );
            })}
        </TableBody>
      </Table>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  );
}
