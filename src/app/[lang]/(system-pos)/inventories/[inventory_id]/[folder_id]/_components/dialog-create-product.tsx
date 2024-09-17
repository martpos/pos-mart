'use client';

import { Button, Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components';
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
import { NormalProductForm } from './form-create-producto-normal';

export function DialogCreateProduct() {
  const { width } = useWindowSize();
  const [side, setSide] = useState(width <= 500 ? 'bottom' : 'right');
  const refSheetNormalProduct = useRef<HTMLButtonElement | null>(null);

  const handleClickSheetNormalProduct = () => {
    if (refSheetNormalProduct.current) {
      refSheetNormalProduct.current.click();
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
              onClick={handleClickSheetNormalProduct}
              className="w-full cursor-pointer bg-blue-500/5 hover:bg-blue-500/20 transition-colors border flex gap-3 items-center rounded-2xl border-blue-500/50 p-3"
            >
              <Layers className="w-5 h-5 text-blue-500" />
              <span className="font-medium">Normal Product</span>
            </DialogClose>
            <div className="w-full cursor-not-allowed bg-neutral-500/5 transition-colors border border-muted flex gap-3 items-center rounded-2xl p-3">
              <PackageOpen className="w-5 h-5 text-neutral-500" />
              <span className="font-medium">Unit/Box Product</span>
            </div>
            <div className="w-full cursor-not-allowed bg-neutral-500/5 transition-colors border border-muted flex gap-3 items-center rounded-2xl p-3">
              <Weight className="w-5 h-5 text-neutral-500" />
              <span className="font-medium">Bulk Product</span>
            </div>
          </div>
        </DialogContent>
      </Dialog>
      <Sheet>
        <SheetTrigger ref={refSheetNormalProduct} className="hidden" />
        <SheetContent side={side}>
          <SheetHeader>
            <SheetTitle>Create Normal Producto</SheetTitle>
            <SheetDescription>
              Create basic products quickly and easily. Ideal for adding common items and managing inventory without
              complications.
            </SheetDescription>
          </SheetHeader>
          <NormalProductForm />
        </SheetContent>
      </Sheet>
    </>
  );
}
