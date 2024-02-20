import { TypeProduct } from "@/types/product";
import { ProductInfoModal } from "./ProductInfoModal";
import { MoreHorizontal } from "lucide-react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export function ProductsTable({
  products,
  refreshProducts,
}: {
  products: TypeProduct[];
  refreshProducts: () => void;
}) {
  return (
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
          <TableRow key={product._id} className="cursor-pointer">
            <TableCell className="first-letter:uppercase">
              {product.name}
            </TableCell>
            <TableCell>{product.code}</TableCell>
            <TableCell>{product.final_price}</TableCell>
            <ProductInfoModal
              product={product}
              refreshProducts={refreshProducts}
            >
              <TableCell>
                <MoreHorizontal />
              </TableCell>
            </ProductInfoModal>
          </TableRow>
        ))}
      </TableBody>
      {products.length === 0 && (
        <TableCaption>
          <div className="w-full h-[400px] flex items-center justify-center">
            No Products
          </div>
        </TableCaption>
      )}
    </Table>
  );
}
