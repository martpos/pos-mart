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
import { useCreateInventoryStore, useInventoriesStore } from '@/store';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { z } from 'zod';

export function ButtonCreateInventory() {
  const { createInventory, isCreatingInventory } = useCreateInventoryStore();
  const { t } = useTranslation();
  const [isOpenDialog, setIsOpenDialog] = useState(false);
  const { addLocalInventory } = useInventoriesStore();

  const formSchema = z.object({
    name: z
      .string({
        required_error: t('modal-create-inventory.input-name.zod-required'),
      })
      .min(2, { message: t('modal-create-inventory.input-name.zod-required') })
      .max(120, { message: t('modal-create-inventory.input-name.zod-max') }),
    description: z
      .string()
      .max(255, { message: t('modal-create-inventory.input-description.zod-max') })
      .optional(),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      description: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    createInventory(
      {
        name: values.name,
        description: values.description,
      },
      (res) => {
        if (res.code === 201 && res.data) {
          form.reset();
          addLocalInventory(res.data.document);
          setIsOpenDialog(false);
        }
      },
    );
  }

  return (
    <Dialog open={isOpenDialog} onOpenChange={setIsOpenDialog}>
      <DialogTrigger asChild>
        <Button className="max-sm:w-full">{t('inventories.button-create')}</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t('modal-create-inventory.title')}</DialogTitle>
          <DialogDescription>{t('modal-create-inventory.description')}</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5 w-full">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('modal-create-inventory.input-name.label')}</FormLabel>
                  <FormControl>
                    <Input
                      placeholder={t('modal-create-inventory.input-name.placeholder')}
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    {t('modal-create-inventory.input-name.description')}
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('modal-create-inventory.input-description.label')}</FormLabel>
                  <FormControl>
                    <Input
                      placeholder={t('modal-create-inventory.input-description.placeholder')}
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    {t('modal-create-inventory.input-description.description')}
                  </FormDescription>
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
                    {t('modal-create-inventory.button-cancel')}
                  </Button>
                </DialogClose>
                <Button disabled={isCreatingInventory} type="submit">
                  {t('modal-create-inventory.button-create')}
                </Button>
              </div>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
