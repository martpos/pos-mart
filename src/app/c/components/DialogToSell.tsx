"use client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ModalToSell } from ".";
import { useSales } from "../salesContext";

export function DialogToSell() {
  const { setProductsSale, sale } = useSales();
  return (
    <Dialog onOpenChange={setProductsSale}>
      <DialogTrigger className="sm:visible max-sm:hidden" asChild>
        <Button size="default" className="w-full">
          To Sell ${sale.total_amount.toLocaleString()}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Pay invoice</DialogTitle>
          <DialogDescription>
            Everything ready? establish the payment method, money received and
            the status of the invoice
          </DialogDescription>
        </DialogHeader>
        <ModalToSell>
          <DialogClose asChild>
            <Button size="default" variant="secondary">
              Closed
            </Button>
          </DialogClose>
        </ModalToSell>
      </DialogContent>
    </Dialog>
  );
}
