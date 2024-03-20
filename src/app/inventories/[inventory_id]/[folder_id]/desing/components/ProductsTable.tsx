/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TypeFetchProducts, TypeProduct } from "@/types/product";
import { File, FileBox, MoreHorizontal, Pen, Trash2 } from "lucide-react";
import { useValuesProducts } from "../hooks/use-values";
import { useProduct } from "@/hooks";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useEffect, useState } from "react";
import { useFolderProducts } from "@/context-mart/pos/products/getFolderProducts";

export function ProductsTable() {
  const { InputProducts } = useValuesProducts();
  const { dataFolderProducts, updateFolderProducts } = useFolderProducts();
  const { UpdateProduct, DeleteProduct } = useProduct();
  const { handleSubmit, register, setValue, watch: watchForm } = useForm();
  const [product, setProduct] = useState<TypeProduct | any>();

  useEffect(() => {
    if (product === undefined) return;
    setValue("name", product?.name);
    setValue("description", product?.description);
    setValue("code", product?.code);
    setValue("base_price", product?.base_price);
    setValue("category", product?.category);
    setValue("quantity", product?.quantity);
    setValue("taxes", product?.taxes);
    setValue("initial_cost", product?.initial_cost);
    setValue("final_price", product?.final_price);
  }, [product, setValue]);

  const { taxes, base_price } = watchForm();

  useEffect(() => {
    if (base_price === "" || taxes === "") {
      return;
    } else {
      const basePriceAsNumber = parseFloat(base_price);
      const taxesAsNumber = parseFloat(taxes);

      const increase = basePriceAsNumber * (taxesAsNumber / 100);
      const final_price = basePriceAsNumber + increase;

      if (!final_price) return;

      setValue("final_price", final_price.toString());
    }
  }, [taxes, base_price]);

  return (
    <div className="px-3">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Code</TableHead>
            <TableHead>Taxes</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Quantity</TableHead>
            <TableHead></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {dataFolderProducts?.docs?.map(
            ({ name, code, final_price, quantity, taxes, uuid, ...p }, i) => {
              return (
                <TableRow key={i}>
                  <TableCell className="flex items-center gap-1">
                    <Badge
                      variant="secondary"
                      className="w-10 h-10 flex items-center justify-center rounded-md p-0 bg-emerald-500/20 hover:bg-emerald-500/20"
                    >
                      <File
                        strokeWidth={1.5}
                        className="w-4 h-4 opacity-50 text-emerald-500"
                      />
                    </Badge>
                    <span className="capitalize max-w-[100px] whitespace-nowrap overflow-hidden text-ellipsis">
                      {name}
                    </span>
                  </TableCell>
                  <TableCell>{code}</TableCell>
                  <TableCell>{taxes}%</TableCell>
                  <TableCell>${final_price}</TableCell>
                  <TableCell>{quantity}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button size="xs" variant="ghost">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Sheet>
                            <SheetTrigger asChild>
                              <Button
                                onClick={() => {
                                  setProduct({
                                    ...p,
                                    name,
                                    code,
                                    final_price,
                                    quantity,
                                    taxes,
                                  });
                                }}
                                variant="ghost"
                                className="flex gap-1"
                                size="sm"
                              >
                                <Pen strokeWidth={1.5} className="w-4 h-4" />
                                <span>Edit Product</span>
                              </Button>
                            </SheetTrigger>
                            <SheetContent side="left">
                              <SheetHeader>
                                <SheetTitle className="text-2xl font-bold">
                                  Edit Product
                                </SheetTitle>
                                <SheetDescription>
                                  View and edit or delete this product
                                </SheetDescription>
                              </SheetHeader>
                              <form
                                onSubmit={handleSubmit(async (data) => {
                                  await UpdateProduct({
                                    name: data.name,
                                    code: data.code,
                                    description: data.description,
                                    category: data.category,
                                    quantity: data.quantity,
                                    initial_cost: data.initial_cost,
                                    base_price: data.base_price,
                                    taxes: data.taxes,
                                    final_price: data.final_price,
                                    product_id: uuid,
                                  });
                                  updateFolderProducts();
                                })}
                                className="flex flex-col gap-1 py-3"
                              >
                                {InputProducts.map((inp, i) => {
                                  return (
                                    <div
                                      key={i}
                                      className="flex-col flex gap-2"
                                    >
                                      <div className="flex gap-3">
                                        {InputProducts[i].map((input, i) => {
                                          return (
                                            <div key={i} className="w-full">
                                              <Label>
                                                {input.title}{" "}
                                                {input.required ? (
                                                  <span className="opacity-70 text-red-500">
                                                    *
                                                  </span>
                                                ) : (
                                                  <span className="opacity-70">
                                                    (optional)
                                                  </span>
                                                )}
                                              </Label>
                                              <Input
                                                type={input.type}
                                                {...register(input.register, {
                                                  required: input.required,
                                                })}
                                              />
                                            </div>
                                          );
                                        })}
                                      </div>
                                    </div>
                                  );
                                })}
                                <SheetFooter>
                                  <SheetClose
                                    className="flex w-full justify-start"
                                    asChild
                                  >
                                    <Button type="submit">Save Changes</Button>
                                  </SheetClose>
                                </SheetFooter>
                              </form>
                            </SheetContent>
                          </Sheet>
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={async () => {
                            await DeleteProduct({ uuid: uuid });
                            setTimeout(() => {
                              updateFolderProducts();
                            }, 100);
                          }}
                        >
                          <Trash2 strokeWidth={1.5} className="w-4 h-4" />
                          <span>Delete Product</span>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              );
            }
          )}
        </TableBody>
      </Table>
    </div>
  );
}
