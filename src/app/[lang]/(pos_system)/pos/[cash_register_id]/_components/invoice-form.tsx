/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { usePOSInvoiceStore } from '../store/invoice-store';
import { FormatPrice } from '@/utilities';
import clsx from 'clsx';
import { useCashRegisterStore } from '@/store';
import { InvoiceCreate } from '@/models';
import { createInvoiceService } from '@/services/invoice';
import { ProductSoldCreate, SaleType } from '@/models/services/product_sold/entity';
import { useProductsFromMultipleInventories } from '@/store/products-standard/get-products-standard-from-multi-inventories-store';
import { Loader } from 'lucide-react';
import { useReactToPrint } from 'react-to-print';
import { Invoice, InvoiceItem } from './simplified-invoice';
import { useWindowSize } from 'usehooks-ts';

const formSchema = z.object({
  moneyReceived: z.string().min(1, { message: 'Money received is required' }),
  invoiceStatus: z.enum(['paid', 'pending']),
  paymentMethod: z.enum(['cash', 'credit card', 'debit card', 'bank transfer']),
});

export function InvoiceForm() {
  const [isOpen, setIsOpen] = useState(false);
  const {
    total_money,
    products,
    payment_method,
    invoice_status,
    setMoneyReceived,
    setInvoiceStatus,
    setPaymentMethod,
    money_received,
    total_items,
    clearInvoice,
  } = usePOSInvoiceStore();
  const { cashRegister, dataCashClosing } = useCashRegisterStore();
  const { refreshProductsStandard } = useProductsFromMultipleInventories();
  const [isCreatingInvoice, setIsCreatingInvoice] = useState(false);
  const [invoiceNumber, setInvoiceNumber] = useState<string | undefined>(undefined);
  const componentRef = useRef<HTMLDivElement>(null);
  const { width } = useWindowSize();

  const items: InvoiceItem[] = products.map((p) => {
    return {
      description: p.name,
      quantity: p.quantity,
      price: p.price_final_plus_iva,
    };
  });

  const handlePrint = useReactToPrint({
    contentRef: componentRef,
  });

  const totalPay = FormatPrice(total_money);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      moneyReceived: '',
      invoiceStatus: invoice_status,
      paymentMethod: payment_method,
    },
  });

  const watchPaymentMethod = form.watch('paymentMethod');
  const watchmoneyReceived = form.watch('moneyReceived');

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const products_sold: ProductSoldCreate[] = products.map((product) => {
      return {
        mmid: product.mmid,
        name: product.name,
        initial_price: product.initial_price,
        price_final: product.price_final,
        price_final_plus_iva: product.price_final_plus_iva,
        quantity: product.quantity,
        iva: product.iva,
        barcode: product.barcode,
        sale_type: SaleType.Basic,
      };
    });

    const invoice: InvoiceCreate = {
      money_received,
      invoice_status: values.invoiceStatus as any,
      payment_method: values.paymentMethod as any,
      cash_register_id: cashRegister?.uuid || '',
      cash_closing_id: dataCashClosing?.mmid || '',
      billing_address: null,
      branch_id: null,
      business_id: null,
      customer: null,
      discounts: null,
      employee_id: null,
    };

    setIsCreatingInvoice(true);

    await createInvoiceService(invoice, products_sold, {}, (res) => {
      if (res?.code === 201) {
        setInvoiceNumber(res.data.document.invoice_number);
        clearInvoice();
        refreshProductsStandard(cashRegister?.inventories);
        form.reset({
          moneyReceived: '',
          invoiceStatus: 'pending',
          paymentMethod: 'cash',
        });
        setIsOpen(false);
      }
      setIsCreatingInvoice(false);
    });
  }

  useEffect(() => {
    if (watchPaymentMethod !== 'cash') {
      form.setValue('moneyReceived', String(total_money));
    }
  }, [watchPaymentMethod, form, totalPay]);

  useEffect(() => {
    setMoneyReceived(Number(watchmoneyReceived));
  }, [watchmoneyReceived]);

  useEffect(() => {
    if (width > 768 && invoiceNumber !== undefined) {
      handlePrint();
      setInvoiceNumber(undefined);
    }
  }, [invoiceNumber, width]);

  return (
    <>
      <div style={{ display: 'none' }}>
        <Invoice invoice_number={invoiceNumber} ref={componentRef} items={items} />
      </div>
      <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
        <AlertDialogTrigger asChild>
          <Button disabled={total_money === 0} size="lg" className="w-full">
            To Sell
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Sell</AlertDialogTitle>
            <AlertDialogDescription>
              Please review and confirm the invoice details.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="flex w-full items-center justify-between gap-4">
                <FormField
                  control={form.control}
                  name="invoiceStatus"
                  render={({ field }) => (
                    <FormItem className="w-full">
                      <FormLabel>Invoice Status</FormLabel>
                      <Select
                        onValueChange={(value) => {
                          field.onChange(value);
                          setInvoiceStatus(value as any);
                        }}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select status" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="paid">Paid</SelectItem>
                          <SelectItem value="pending">Pending</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="paymentMethod"
                  render={({ field }) => (
                    <FormItem className="w-full">
                      <FormLabel>Payment Method</FormLabel>
                      <Select
                        onValueChange={(value) => {
                          field.onChange(value);
                          setPaymentMethod(value as any);
                        }}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select method" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="cash">Cash</SelectItem>
                          <SelectItem value="credit card">Credit Card</SelectItem>
                          <SelectItem value="debit card">Debit Card</SelectItem>
                          <SelectItem value="bank transfer">Bank Transfer</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              {watchPaymentMethod === 'cash' && (
                <FormField
                  control={form.control}
                  name="moneyReceived"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Money Received</FormLabel>
                      <FormControl>
                        <Input autoFocus type="number" step="0.01" min={0} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}
              <div className="flex w-full justify-between items-center gap-4">
                <Label>Total Items</Label>
                <div className="font-medium">{total_items}</div>
              </div>
              <div className="flex w-full justify-between items-center gap-4">
                <Label>Change</Label>
                <div
                  className={clsx('font-medium', {
                    'text-red-500': money_received - total_money < 0,
                  })}
                >
                  {FormatPrice(money_received - total_money)}
                </div>
              </div>

              <div className="flex w-full justify-between items-center gap-4">
                <Label>Total to Pay</Label>
                <div className="font-medium">{totalPay}</div>
              </div>
              <div className="flex w-full justify-between items-center gap-4">
                <Label>Rounded Amount (Cash Payment)</Label>
                <div className="font-medium">{FormatPrice(Math.round(total_money))}</div>
              </div>
              <div className="flex pt-5 items-center justify-between gap-4">
                <Button
                  onClick={() => {
                    setIsOpen(false);
                  }}
                  type="button"
                  variant="ghost"
                  className="w-full"
                >
                  Cancel
                </Button>
                <Button
                  disabled={money_received - total_money < 0 || isCreatingInvoice}
                  type="submit"
                  className="w-full flex items-center gap-1"
                >
                  {isCreatingInvoice && <Loader className="w-4 h-4 animate-spin" />}
                  Sell
                </Button>
              </div>
            </form>
          </Form>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
