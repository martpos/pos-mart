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
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Layers, PackageOpen, Weight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useWindowSize } from 'usehooks-ts';
import { FormCreateStandardProduct } from './product-standard';

export function DialogCreateProduct() {
  const { width } = useWindowSize();
  const [side, setSide] = useState(width <= 500 ? 'bottom' : 'right');
  const refSheetProductStandard = useRef<HTMLButtonElement | null>(null);
  const refSheetCloseModalProductStandard = useRef<HTMLButtonElement | null>(null);

  const handleClickSheetProductStandard = () => {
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
    <>
      <Dialog>
        <DialogTrigger asChild>
          <Button size="lg">Create Product</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create Producto</DialogTitle>
            <DialogDescription>Select the type of product you want to create</DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <DialogClose
              onClick={handleClickSheetProductStandard}
              className="w-full cursor-pointer bg-blue-500/5 hover:bg-blue-500/20 transition-colors border flex gap-3 items-center rounded-lg border-blue-500/50 p-3"
            >
              <Layers className="w-4 h-4 text-blue-500" />
              <span className="text-sm">Standard</span>
            </DialogClose>
            <div className="w-full cursor-not-allowed bg-neutral-500/5 transition-colors border dark:border-muted/50 flex gap-3 items-center rounded-lg p-3">
              <PackageOpen className="w-4 h-4 text-neutral-500" />
              <span className="text-sm">Unit/Box</span>
            </div>
            <div className="w-full cursor-not-allowed bg-neutral-500/5 transition-colors border dark:border-muted/50 flex gap-3 items-center rounded-lg p-3">
              <Weight className="w-4 h-4 text-neutral-500" />
              <span className="text-sm">Bulk</span>
            </div>
          </div>
        </DialogContent>
      </Dialog>
      <Sheet>
        <SheetTrigger ref={refSheetProductStandard} className="hidden" />
        <SheetContent side={side}>
          <SheetHeader>
            <SheetTitle>Create Standard Product</SheetTitle>
            <SheetDescription>
              Create Standard products quickly and easily. Ideal for adding common items and managing inventory without
              complications.
            </SheetDescription>
          </SheetHeader>
          <FormCreateStandardProduct closedModalFn={closeModalProductStandard} />
          <SheetClose ref={refSheetCloseModalProductStandard} className="hidden" />
        </SheetContent>
      </Sheet>
    </>
  );
}
