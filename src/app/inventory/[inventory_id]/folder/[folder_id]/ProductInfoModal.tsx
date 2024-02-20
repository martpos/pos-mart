import { ScrollArea } from "@/components/ui/scroll-area";
import { GetFolderProducts, useProduct } from "@/hooks";
import { TypeProduct } from "@/types/product";
import { ReactNode } from "react";
import { ProductDetails } from "./ProductDetails";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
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

interface Props {
  product: TypeProduct;
  children: ReactNode;
  refreshProducts: () => void;
}

export function ProductInfoModal({
  product,
  children,
  refreshProducts,
}: Props) {
  const { Delete } = useProduct();
  return (
    <Dialog>
      <DialogTrigger className="w-full">{children}</DialogTrigger>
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
                  Delete this product
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>
                    Are you sure to delete the product?
                  </AlertDialogTitle>
                  <AlertDialogDescription>
                    This action can not be undone. This will permanently remove
                    the product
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
                        refreshProducts();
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
  );
}
