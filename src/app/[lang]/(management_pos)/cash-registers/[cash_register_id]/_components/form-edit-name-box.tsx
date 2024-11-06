/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  useACashRegisterStore,
  useCashRegistersStore,
  useUpdateCashRegisterStore,
} from '@/store/cash-registers';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader } from 'lucide-react';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

const formSchema = z.object({
  name: z
    .string()
    .min(5, {
      message: 'Name must be at least 5 characters.',
    })
    .max(25, {
      message: 'The name must have a maximum of 25 characters.',
    }),
});

export function FormEditNameBox() {
  const { refreshCashRegisters } = useCashRegistersStore();
  const { cashRegister, refreshACashRegister } = useACashRegisterStore();
  const { updateCashRegister, isUpdatingCashRegister } = useUpdateCashRegisterStore();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  useEffect(() => {
    if (cashRegister?.name) {
      form.setValue('name', cashRegister?.name);
    }
  }, [cashRegister]);

  const nameWatch = form.watch('name');

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (cashRegister?.mmid) {
      await updateCashRegister(cashRegister?.mmid, {
        name: values.name,
        pin: null,
      });
      await refreshACashRegister(cashRegister?.mmid);
      await refreshCashRegisters();
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input disabled={!cashRegister?.name} className="bg-background" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button
          className="flex gap-1"
          disabled={
            isUpdatingCashRegister || !cashRegister?.name || nameWatch === cashRegister.name
          }
          type="submit"
        >
          {isUpdatingCashRegister && <Loader className="w-4 h-4 stroke-1 animate-spin" />}
          Save
        </Button>
      </form>
    </Form>
  );
}
