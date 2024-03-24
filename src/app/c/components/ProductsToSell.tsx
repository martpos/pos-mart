"use client";
import { Badge } from "@/components/ui/badge";
import { productSold } from "../[cash_registers_id]/type";
import { useSales } from "../salesContext";
import { TableCell, TableRow } from "@/components/ui/table";
import { Validator } from "@/components/Validator";
import {
  FileCheck,
  FileWarning,
  Minus,
  MoreHorizontal,
  Pen,
  Plus,
  Trash,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Props {
  products: productSold[];
}

export function ProductToSell({ products }: Props) {
  const {
    ProductsAvailable,
    MinusProductAmount,
    PlusProductAmount,
    RemoveProductToSell,
  } = useSales();

  return products
    .map(({ name, product_id, amount, price }, i) => {
      const no_item = ProductsAvailable(product_id, amount);
      return (
        <TableRow
          className={`cursor-pointer outline outline-1 outline-transparent transition-colors hover:outline-green-500/30 ${
            !no_item && "outline-yellow-500/30 hover:outline-yellow-500/30"
          } w-[95%] bg-muted/50 flex justify-between rounded-md`}
          key={i}
        >
          <TableCell className="flex items-center gap-1 w-[200px]">
            <Badge
              variant="secondary"
              className={`w-10 h-10 flex items-center justify-center rounded-md p-0 bg-green-500/10 hover:bg-green-500/10 ${
                !no_item && "bg-yellow-500/10 hover:bg-yellow-500/10"
              }`}
            >
              <Validator
                isValid={no_item}
                error={
                  <FileWarning
                    strokeWidth={1}
                    className="w-5 h-5 text-yellow-500"
                  />
                }
              >
                <FileCheck strokeWidth={1} className="w-5 h-5 text-green-500" />
              </Validator>
            </Badge>
            <div className="flex flex-col">
              <span className="capitalize text-base max-w-[100px] whitespace-nowrap overflow-hidden text-ellipsis">
                {name}
              </span>
              <p className="text-xs opacity-50">${price.toLocaleString()}</p>
            </div>
          </TableCell>
          <TableCell className="flex items-center gap-1">
            <Button
              onClick={() => {
                MinusProductAmount(product_id);
              }}
              variant="secondary"
              className="flex gap-1"
              size="xs"
            >
              <Minus strokeWidth={1.5} className="w-4 h-4 opacity-50" />
            </Button>
            <span className="w-[30px] text-center">{amount}</span>
            <Button
              onClick={() => {
                PlusProductAmount(product_id);
              }}
              variant="secondary"
              className="flex gap-1"
              size="xs"
            >
              <Plus strokeWidth={1.5} className="w-4 h-4 opacity-50" />
            </Button>
          </TableCell>
          <TableCell className="flex items-center gap-1">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="secondary" className="flex gap-1" size="xs">
                  <MoreHorizontal
                    strokeWidth={1.5}
                    className="w-4 h-4 opacity-50"
                  />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem disabled className="flex gap-1 items-center">
                  <Pen strokeWidth={1.5} className="w-4 h-4" />
                  <span>Edit</span>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => {
                    RemoveProductToSell(product_id);
                  }}
                  className="flex gap-1 items-center"
                >
                  <Trash strokeWidth={1.5} className="w-4 h-4" />
                  <span>Remove</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </TableCell>
        </TableRow>
      );
    })
    .reverse();
}
