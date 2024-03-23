import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { ModalToSell } from ".";
import { useSales } from "../salesContext";

export function DrawerToSell() {
  const { setProductsSale, sale } = useSales();

  return (
    <Drawer onOpenChange={setProductsSale}>
      <DrawerTrigger className="sm:hidden max-sm:visible" asChild>
        <Button className="bg-green-500 w-full hover:bg-green-500/90">
          To Sell ${sale.total_amount.toLocaleString()}
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Pay invoice</DrawerTitle>
          <DrawerDescription>
            Everything ready? establish the payment method, money received and
            the status of the invoice
          </DrawerDescription>
        </DrawerHeader>
        <ModalToSell className="p-3">
          <DrawerClose asChild>
            <Button size="default" variant="secondary">
              Closed
            </Button>
          </DrawerClose>
        </ModalToSell>
      </DrawerContent>
    </Drawer>
  );
}
