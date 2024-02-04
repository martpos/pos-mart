"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TypeFetchProducts, TypeProduct } from "@/types/product";
import { MoreHorizontal } from "lucide-react";
import { useParams } from "next/navigation";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ProductDetails } from "./ProductDetails";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useProduct } from "@/hooks";
import { toast } from "sonner";

interface Props {
  dataProducts: TypeFetchProducts | undefined;
  products: TypeProduct[] | undefined;
}

export function Products({ dataProducts, products }: Props) {
  const params: any = useParams();
  const { Delete } = useProduct();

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
      <div className="h-[665px]">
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
                <Dialog>
                  <DialogTrigger className="w-full">
                    <TableCell>
                      <MoreHorizontal />
                    </TableCell>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle className="w-full flex justify-start text-2xl">
                        Product Info
                      </DialogTitle>
                    </DialogHeader>
                    <DialogDescription>
                      <ScrollArea className="h-[350px] my-5">
                        <ProductDetails product={product} />
                      </ScrollArea>
                      <div className="flex gap-2 justify-between w-full">
                        <Button size="sm">Edit</Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button size="sm" variant={"destructive"}>
                              Eliminate
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>
                                Are you sure to delete the product?
                              </AlertDialogTitle>
                              <AlertDialogDescription>
                                This action can not be undone. This will
                                permanently remove the product
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <DialogClose asChild>
                                <AlertDialogAction
                                  onClick={async () => {
                                    await Delete({
                                      uuid: product.uuid,
                                    });
                                  }}
                                >
                                  Yes Delete
                                </AlertDialogAction>
                              </DialogClose>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </DialogDescription>
                  </DialogContent>
                </Dialog>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {products?.length === 0 && (
          <div className="w-full h-[400px] flex items-center justify-center">
            <p className="text-neutral-500">
              There are no products created in this folder.
            </p>
          </div>
        )}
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
