/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useInventoriesStore, useInventoryStore, useUpdateInventoryStore } from '@/store';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { SkeletonCardEditInventory } from './skeletons';
import { useParams } from 'next/navigation';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name is required' }).max(150, { message: '' }),
  description: z.string().max(255, { message: '' }).optional(),
});

export function CardEditInventory() {
  const { inventory, isLoadingInventory, setInventory } = useInventoryStore();
  const { isUpdatingInventory, updateInventory } = useUpdateInventoryStore();
  const { updateLocalInventory } = useInventoriesStore();
  const [hasChanges, setHasChanges] = useState(false);
  const { inventory_id }: { inventory_id: string } = useParams();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      description: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    updateInventory(
      {
        name: values.name,
        description: values.description,
      },
      inventory_id,
      (data) => {
        if (!data.is_error && inventory) {
          setInventory({
            ...inventory,
            name: values.name,
            description: values.description,
          });
          updateLocalInventory(
            {
              ...inventory,
              name: values.name,
              description: values.description,
              updated_at: new Date().toString(),
            },
            inventory_id,
          );
        }
      },
    );
  }

  useEffect(() => {
    if (inventory) {
      form.reset({
        name: inventory.name,
        description: inventory.description || '',
      });
    }
  }, [inventory]);

  useEffect(() => {
    const subscription = form.watch((values) => {
      const isNameChanged = values.name !== inventory?.name;
      const isDescriptionChanged = values.description !== inventory?.description;
      setHasChanges(isNameChanged || isDescriptionChanged);
    });
    return () => subscription.unsubscribe();
  }, [form.watch, inventory]);

  return isLoadingInventory ? (
    <SkeletonCardEditInventory />
  ) : (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg leading-5 line-clamp-2">Edit Inventory</CardTitle>
        <CardDescription>Edit your basic inventory information.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5 w-full">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Name Inventory" {...field} />
                  </FormControl>
                  <FormDescription>Name inventory is obligatory</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Input placeholder="Description Inventory" {...field} />
                  </FormControl>
                  <FormDescription>Opcional description inventory</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button disabled={!hasChanges || isUpdatingInventory} type="submit">
              Save changes
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
