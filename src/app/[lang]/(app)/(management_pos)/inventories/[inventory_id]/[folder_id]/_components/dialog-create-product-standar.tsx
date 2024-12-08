'use client';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { X } from 'lucide-react';
import { Dispatch, SetStateAction } from 'react';
import { FormCreateProductStandard } from './form-create-product-standard';

export function DialogCreateProductStandard({
  isOpenDialog,
  setIsOpenDialog,
}: {
  isOpenDialog: boolean;
  setIsOpenDialog: Dispatch<SetStateAction<boolean>>;
}) {
  return (
    <Dialog open={isOpenDialog} onOpenChange={setIsOpenDialog}>
      <DialogTrigger asChild>
        <Button className="flex gap-1 md:col-span-2 xl:col-span-1 items-center">
          Create Product
        </Button>
      </DialogTrigger>
      <DialogContent className="flex overflow-hidden flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:hidden">
        <DialogHeader className="contents space-y-0 text-left">
          <DialogTitle className="border-b flex justify-between items-center border-border px-6 py-4 text-base">
            Create Product Standard
            <DialogClose asChild>
              <Button size="icon" variant="ghost" className="rounded-full">
                <X />
              </Button>
            </DialogClose>
          </DialogTitle>
          <DialogDescription />
          <ScrollArea enableHorizontalDrag={false} className="flex max-h-full flex-col">
            <DialogDescription className="p-5" asChild>
              <FormCreateProductStandard setIsOpenDialog={setIsOpenDialog} />
            </DialogDescription>
          </ScrollArea>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
