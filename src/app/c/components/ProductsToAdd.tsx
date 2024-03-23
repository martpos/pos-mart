import { Badge } from "@/components/ui/badge";
import { TableCell, TableRow } from "@/components/ui/table";
import { Tag } from "lucide-react";
import { useSales } from "../salesContext";
import { TypeProduct } from "@/types/product";

interface Props {
  products: TypeProduct[];
}

export function ProductsToAdd({ products }: Props) {
  const { AddAProductToSale } = useSales();

  return products?.map((item, i) => {
    const product = {
      name: item.name,
      amount: 1,
      code: item.code,
      description: item.description,
      price: item.final_price,
      folder_id: item.folder_id,
      inventory_id: item.inventory_id,
      product_id: item.uuid,
    };

    return (
      <TableRow
        onClick={() => {
          AddAProductToSale(item.uuid, { ...item }, product);
        }}
        className="cursor-pointer outline outline-1 outline-transparent transition-colors hover:outline-neutral-500/30 lg:w-[49%] w-[95%] bg-muted/50 flex rounded-md"
        key={i}
      >
        <TableCell className="flex items-center gap-1">
          <Badge
            variant="secondary"
            className={`w-16 h-16 flex items-center justify-center rounded-md p-0 bg-neutral-500/10 hover:bg-neutral-500/10`}
          >
            <Tag strokeWidth={1} className="w-5 h-5 text-neutral-500" />
          </Badge>
          <div className="flex flex-col">
            <strong className="capitalize text-base w-full max-sm:w-full max-md:w-[150px] max-[845px]:w-[250px] lg:w-[220px] xl:w-full whitespace-nowrap overflow-hidden text-ellipsis">
              {item.name}
            </strong>
            <span className="capitalize text-base w-full max-sm:w-full max-md:w-[150px] whitespace-nowrap overflow-hidden text-ellipsis">
              ${item.final_price.toLocaleString()}
            </span>
            <p className="text-xs opacity-50">{item.code}</p>
          </div>
        </TableCell>
      </TableRow>
    );
  });
}
