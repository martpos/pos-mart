/* eslint-disable react-hooks/exhaustive-deps */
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
import { useFoldersStore, useFolderStore, useUpdateFolderStore } from '@/store';
import { zodResolver } from '@hookform/resolvers/zod';
import { useParams } from 'next/navigation';
import { Dispatch, SetStateAction, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name is required' }).max(150, { message: '' }),
  description: z.string().max(255, { message: '' }).optional(),
});
export function ModalUpdateFolder({
  isOpenDialog,
  setIsOpenDialog,
}: {
  isOpenDialog: boolean;
  setIsOpenDialog: Dispatch<SetStateAction<boolean>>;
}) {
  const { folder_id, inventory_id }: { folder_id: string; inventory_id: string } = useParams();
  const { folder, setFolder } = useFolderStore();
  const { updateLocalFolder } = useFoldersStore();
  const { updateFolder, isUpdatingFolder } = useUpdateFolderStore();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: folder?.name || '',
      description: folder?.description || '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    updateFolder(
      {
        name: values.name,
        description: values.description,
        folder_id,
        inventory_id,
      },
      (res) => {
        if (res.code === 200 && res.data && folder) {
          form.reset();
          setIsOpenDialog(false);
          updateLocalFolder(
            {
              ...folder,
              name: values.name,
              description: values.description,
              updated_at: new Date().toString(),
            },
            folder_id,
          );
          setFolder({
            ...folder,
            name: values.name,
            description: values.description,
            updated_at: new Date().toString(),
          });
        }
      },
    );
  }

  useEffect(() => {
    if (folder) {
      form.reset({
        name: folder?.name || '',
        description: folder?.description || '',
      });
    }
  }, [folder]);

  return (
    <Dialog open={isOpenDialog} onOpenChange={setIsOpenDialog}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Folder</DialogTitle>
          <DialogDescription>Customize and edit your folder.</DialogDescription>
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
                <Button disabled={isUpdatingFolder} type="submit">
                  Save changes
                </Button>
              </div>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
