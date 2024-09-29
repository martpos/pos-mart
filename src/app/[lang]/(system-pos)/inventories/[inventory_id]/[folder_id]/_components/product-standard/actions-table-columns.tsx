'use client';

import {
  Button,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { DocumentPaginationProductStandardResponse } from '@/models';
import { MoreHorizontal } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useWindowSize } from 'usehooks-ts';
import { FormEditStandardProduct } from './form-edit-product-standard';
import { useProductStandardStore } from '@/store';

export function Actions({ product }: { product: DocumentPaginationProductStandardResponse }) {
  const { width } = useWindowSize();
  const [side, setSide] = useState(width <= 500 ? 'bottom' : 'right');
  const refSheetProductStandard = useRef<HTMLButtonElement | null>(null);
  const refSheetCloseModalProductStandard = useRef<HTMLButtonElement | null>(null);
  const { resetProductStandardState } = useProductStandardStore();

  const handleClickSheetProductStandard = () => {
    resetProductStandardState();
    if (refSheetProductStandard.current) {
      refSheetProductStandard.current.click();
    }
  };

  const closeModalProductStandard = () => {
    if (refSheetCloseModalProductStandard.current) {
      refSheetCloseModalProductStandard.current.click();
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
          <DropdownMenuItem onClick={handleClickSheetProductStandard}>Edit Product</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <Sheet>
        <SheetTrigger ref={refSheetProductStandard} className="hidden" />
        <SheetContent side={side}>
          <SheetHeader>
            <SheetTitle>Edit Product Standard</SheetTitle>
            <SheetDescription>Edit Standard products quickly and easily</SheetDescription>
          </SheetHeader>
          <FormEditStandardProduct closedModalFn={closeModalProductStandard} product_id={product.mmid} />
          <SheetClose ref={refSheetCloseModalProductStandard} className="hidden" />
        </SheetContent>
      </Sheet>
    </div>
  );
}
