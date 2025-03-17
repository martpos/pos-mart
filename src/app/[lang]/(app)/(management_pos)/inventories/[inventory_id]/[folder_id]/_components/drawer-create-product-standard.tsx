import { Button } from '@/components/ui/button';
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import { FormCreateProductStandard } from './form-create-product-standard';
import { Dispatch, SetStateAction } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';

export function DrawerCreateProductStandard({
  isOpenDrawer,
  setIsOpenDrawer,
}: {
  isOpenDrawer: boolean;
  setIsOpenDrawer: Dispatch<SetStateAction<boolean>>;
}) {
  return (
    <Drawer open={isOpenDrawer} onOpenChange={setIsOpenDrawer}>
      <DrawerTrigger asChild>
        <Button className="flex gap-1 md:col-span-2 xl:col-span-1 items-center">
          Create Product
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Create Product Standard</DrawerTitle>
          <DrawerDescription />
        </DrawerHeader>
        <ScrollArea enableHorizontalDrag={false} className="flex max-h-[70vh] flex-col">
          <FormCreateProductStandard setIsOpenDialog={setIsOpenDrawer} />
        </ScrollArea>
      </DrawerContent>
    </Drawer>
  );
}
