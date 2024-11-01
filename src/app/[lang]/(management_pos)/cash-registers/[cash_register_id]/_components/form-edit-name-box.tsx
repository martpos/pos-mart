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
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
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

export function FormEditNameBox({ name }: { name?: string }) {
  const { refresh } = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: name || '',
    },
  });

  async function onSubmit(_values: z.infer<typeof formSchema>) {
    setIsLoading(true);

    setIsLoading(false);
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
        <Button className="flex gap-1" disabled={isLoading} type="submit">
          {isLoading && <Loader className="w-4 h-4 stroke-1 animate-spin" />}
          Save
        </Button>
      </form>
    </Form>
  );
}
