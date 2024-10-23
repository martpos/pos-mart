'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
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

const formSchema = z.object({
  moneyReceived: z.string().min(1, { message: 'Money received is required' }),
  invoiceStatus: z.enum(['paid', 'pending']),
  paymentMethod: z.enum(['cash', 'credit card', 'debit card', 'bank transfer']),
});

export function InvoiceForm() {
  const [isOpen, setIsOpen] = useState(false);
  const { total_money, } = usePOSInvoiceStore();

  // These values would be calculated or provided by your business logic
  const totalPay = '100.00';
  const totalItems = '5';

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      moneyReceived: totalPay,
      invoiceStatus: 'pending',
      paymentMethod: 'cash',
    },
  });

  const watchPaymentMethod = form.watch('paymentMethod');

  useEffect(() => {
    if (watchPaymentMethod !== 'cash') {
      form.setValue('moneyReceived', totalPay);
    }
  }, [watchPaymentMethod, form, totalPay]);

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log('Invoice details confirmed', {
      ...values,
      totalPay,
      totalItems,
    });
    setIsOpen(false);
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button disabled={total_money === 0} size="lg" className="w-full">
          To Sell
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>To Sell</DialogTitle>
          <DialogDescription>Please review and confirm the invoice details.</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="flex w-full items-center justify-between gap-4">
              <FormField
                control={form.control}
                name="invoiceStatus"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel>Invoice Status</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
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
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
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
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}
            <div className="flex w-full justify-between items-center gap-4">
              <Label>Total Items</Label>
              <div className="font-medium">{totalItems}</div>
            </div>
            <div className="flex w-full justify-between items-center gap-4">
              <Label>Total to Pay</Label>
              <div className="font-medium">${totalPay}</div>
            </div>
            <div className="flex items-center justify-between gap-4">
              <DialogClose asChild>
                <Button type="button" variant="secondary" className="w-full">
                  Cancel
                </Button>
              </DialogClose>
              <Button type="submit" className="w-full">
                Confirm Sale
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
