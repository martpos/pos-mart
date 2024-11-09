'use client';

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { DocumentPaginationProductStandardResponse } from '@/models/services';
import { MoreHorizontal } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useWindowSize } from 'usehooks-ts';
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
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';

export function Actions({ product }: { product: DocumentPaginationProductStandardResponse }) {
  const { width } = useWindowSize();
  const [side, setSide] = useState<'top' | 'bottom' | 'left' | 'right' | null | undefined>(
    width <= 500 ? 'bottom' : 'right',
  );
  const refSheetProductStandard = useRef<HTMLButtonElement | null>(null);
  const refAlertDialogDeleteProductStandard = useRef<HTMLButtonElement | null>(null);
  const refSheetCloseModalProductStandard = useRef<HTMLButtonElement | null>(null);

  const handleClickSheetProductStandard = () => {
    if (refSheetProductStandard.current) {
      refSheetProductStandard.current.click();
    }
  };
  const handleClickDeleteProductStandard = () => {
    if (refAlertDialogDeleteProductStandard.current) {
      refAlertDialogDeleteProductStandard.current.click();
    }
  };

  useEffect(() => {
    setSide(width <= 500 ? 'bottom' : 'right');
  }, [width]);

  return (
    <div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 w-8 p-0">
            <span className="sr-only">Open menu</span>
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
          <DropdownMenuItem onClick={() => navigator.clipboard.writeText(product.barcode)}>
            Copy Barcode
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>View Product</DropdownMenuItem>
          <DropdownMenuItem onClick={handleClickSheetProductStandard}>
            Edit Product
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleClickDeleteProductStandard}>
            Delete Product
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <Sheet>
        <SheetTrigger ref={refSheetProductStandard} className="hidden" />
        <SheetContent side={side}>
          <SheetHeader>
            <SheetTitle>Edit Product Standard</SheetTitle>
            <SheetDescription>Edit Standard products quickly and easily</SheetDescription>
          </SheetHeader>

          <SheetClose ref={refSheetCloseModalProductStandard} className="hidden" />
        </SheetContent>
      </Sheet>
      <AlertDialog>
        <AlertDialogTrigger ref={refAlertDialogDeleteProductStandard} className="hidden" />
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Product</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. Once deleted, you will not be able to recover this
              product.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>Delete Product</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
