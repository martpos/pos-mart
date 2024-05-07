"use client";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useFolderProducts } from "@/contexts/pos/product/folder-products.context";
import { FormatPrice } from "@/utilities";

export function ProductsTableFolder() {
  const { folderProducts } = useFolderProducts();

  return (
    <Table>
      <TableCaption>A list of your recent invoices.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">Name</TableHead>
          <TableHead>Code</TableHead>
          <TableHead>Quantity</TableHead>
          <TableHead>Taxes</TableHead>
          <TableHead>Initial Cost</TableHead>
          <TableHead>Base Price</TableHead>
          <TableHead>Final Price</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {folderProducts?.map(
          ({
            uuid,
            name,
            code,
            quantity_available,
            taxes,
            initial_cost,
            base_price,
            final_price,
          }) => {
            return (
              <TableRow key={uuid}>
                <TableCell className="font-medium">{name}</TableCell>
                <TableCell className="font-medium">{code}</TableCell>
                <TableCell className="font-medium">
                  {quantity_available}
                </TableCell>
                <TableCell className="font-medium">{taxes}%</TableCell>
                <TableCell className="font-medium">
                  {FormatPrice(initial_cost)}
                </TableCell>
                <TableCell className="font-medium">
                  {FormatPrice(base_price)}
                </TableCell>
                <TableCell className="font-medium">
                  {FormatPrice(final_price)}
                </TableCell>
              </TableRow>
            );
          }
        )}
      </TableBody>
    </Table>
  );
}
