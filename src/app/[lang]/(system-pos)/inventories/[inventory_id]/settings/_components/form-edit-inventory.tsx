'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { editInventoryService } from '@/services';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Loader } from 'lucide-react';
import { useInventories } from '@/hooks';

const formSchema = z.object({
  name: z
    .string()
    .min(5, {
      message: 'Name must be at least 5 characters.',
    })
    .max(25, {
      message: 'The name must have a maximum of 25 characters.',
    }),
  description: z.string().optional(),
});

export function FormEditInventory({
  name,
  description,
  inventory_id,
}: {
  name?: string;
  description?: string;
  inventory_id: string;
}) {
  const { refresh } = useRouter();
  const { refreshInventories } = useInventories();
  const [isLoading, setIsLoading] = useState(false);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: name || '',
      description: description || '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    await editInventoryService(
      {
        name: values.name,
        description: values.description || '',
      },
      inventory_id,
    );
    setIsLoading(false);
    refreshInventories();
    refresh();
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
                <Input className="bg-background" {...field} />
              </FormControl>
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
                <Input className="bg-background" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button className="flex gap-1" disabled={isLoading} type="submit">
          {isLoading && <Loader className="w-4 h-4 stroke-1 animate-spin" />}
          Save
        </Button>
      </form>
    </Form>
  );
}
