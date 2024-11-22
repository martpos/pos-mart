'use client';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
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
import { useCreateFolderStore, useFoldersStore } from '@/store';
import { zodResolver } from '@hookform/resolvers/zod';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name is required' }).max(150, { message: '' }),
  description: z.string().max(255, { message: '' }).optional(),
});
export function ButtonCreateFolder() {
  const { createFolder, isCreatingFolder } = useCreateFolderStore();
  const [isOpenDialog, setIsOpenDialog] = useState(false);
  const { addLocalFolder } = useFoldersStore();
  const { inventory_id }: { inventory_id: string } = useParams();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      description: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    createFolder(
      {
        name: values.name,
        description: values.description,
        inventory_id,
      },
      (res) => {
        if (res.code === 201 && res.data) {
          form.reset();
          addLocalFolder(res.data.document);
          setIsOpenDialog(false);
        }
      },
    );
  }

  return (
    <Dialog open={isOpenDialog} onOpenChange={setIsOpenDialog}>
      <DialogTrigger asChild>
        <Button className="max-sm:w-full">Create Folder</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create Folder</DialogTitle>
          <DialogDescription>Create an folder to manage your products</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5 w-full">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Name Folder" {...field} />
                  </FormControl>
                  <FormDescription>Name folder is obligatory</FormDescription>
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
                    <Input placeholder="Description Folder" {...field} />
                  </FormControl>
                  <FormDescription>Opcional description folder</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <div className="flex justify-between w-full">
                <DialogClose asChild>
                  <Button
                    onClick={() => form.reset({ name: '', description: '' })}
                    type="button"
                    variant="secondary"
                  >
                    Cancel
                  </Button>
                </DialogClose>
                <Button disabled={isCreatingFolder} type="submit">
                  Create
                </Button>
              </div>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
