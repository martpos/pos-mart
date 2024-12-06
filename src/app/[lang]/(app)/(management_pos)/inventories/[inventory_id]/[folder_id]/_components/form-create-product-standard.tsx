'use client';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Textarea } from '@/components/ui/textarea';
import { useCharacterLimit } from '@/hooks/use-character-limit';
import { useImageUpload } from '@/hooks/use-image-upload';
import { yupResolver } from '@hookform/resolvers/yup';
import clsx from 'clsx';
import { format } from 'date-fns';
import {
  ArrowDown,
  Barcode,
  CalendarIcon,
  CircleCheck,
  DollarSign,
  ImageIcon,
  Pencil,
  Percent,
  Tag,
  X,
} from 'lucide-react';
import Image from 'next/image';
import { ChangeEvent, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';

const formStandardSchema = yup.object().shape({
  name: yup.string().required('Name is required'),
  category: yup.string().optional(),
  initial_price: yup
    .number()
    .transform((value) => (isNaN(value) ? 0 : value))
    .min(0.01, 'Initial price must be greater than zero')
    .required('Initial price is required'),
  iva: yup
    .number()
    .transform((value) => (isNaN(value) ? 0 : value))
    .min(0, 'IVA must be at least 0%')
    .max(100, 'IVA cannot exceed 100%'),
  final_price: yup
    .number()
    .transform((value) => (isNaN(value) ? 0 : value))
    .min(0.01, 'Final price must be greater than zero')
    .required('Final price is required')
    .test(
      'is-greater-than-initial',
      'Final price must be greater than the initial price',
      function (value) {
        const { initial_price } = this.parent;
        return value >= initial_price;
      },
    ),
  available_quantity: yup
    .number()
    .transform((value) => (isNaN(value) ? 0 : value))
    .min(1, 'Available quantity must be at least 1')
    .required('Available quantity is required'),
  low_stock_threshold: yup
    .number()
    .transform((value) => (isNaN(value) ? 0 : value))
    .min(1, 'Low stock has to be greater than 1')
    .required('Low stock is required'),
  barcode: yup.string().required('Barcode is required').max(215, 'Barcode must be 215 characters'),
  description: yup.string().optional().max(180, 'Description must be 180 characters'),
  discount_amount: yup
    .number()
    .transform((value) => (isNaN(value) ? 0 : value))
    .positive('Discount amount must be greater than 0')
    .when('$hasDiscount', (hasDiscount, schema) => {
      return hasDiscount
        ? schema.required('Discount amount is required when discount is applied')
        : schema.optional();
    }),
});

export function FormCreateProductStandard() {
  const [expirationDate, setExpirationDate] = useState<Date | undefined>(new Date());
  const [hasDiscount, setHasDiscount] = useState(false);
  const {
    previewUrl,
    fileInputRef,
    handleThumbnailClick,
    handleFileChange,
    handleRemove,
    fileName,
  } = useImageUpload();
  const maxLength = 180;
  const { characterCount, handleChange, maxLength: limit } = useCharacterLimit({ maxLength });

  const form = useForm<yup.InferType<typeof formStandardSchema>>({
    resolver: yupResolver(formStandardSchema),
    context: { hasDiscount },
    defaultValues: {
      name: '',
      category: '',
      initial_price: undefined,
      iva: undefined,
      final_price: undefined,
      available_quantity: undefined,
      low_stock_threshold: undefined,
      barcode: '',
      discount_amount: undefined,
      description: '',
    },
  });

  async function onSubmit(values: yup.InferType<typeof formStandardSchema>) {
    console.log(values);
  }

  const description = form.watch('description');

  useEffect(() => {
    handleChange({ target: { value: description } } as ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >);
  }, [description, handleChange]);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5 p-6 rounded-lg">
        <div>
          <div className="relative inline-flex">
            <Button
              type="button"
              variant="outline"
              className="relative size-24 overflow-hidden"
              onClick={handleThumbnailClick}
              aria-label={previewUrl ? 'Change image' : 'Upload image'}
            >
              {previewUrl ? (
                <Image
                  className="h-full w-full object-cover"
                  src={previewUrl}
                  alt="Preview of uploaded image"
                  width={40}
                  height={40}
                  style={{ objectFit: 'cover' }}
                />
              ) : (
                <div aria-hidden="true">
                  <ImageIcon className="opacity-60" size={16} strokeWidth={2} />
                </div>
              )}
            </Button>
            {previewUrl && (
              <Button
                type="button"
                onClick={handleRemove}
                size="icon"
                variant="destructive"
                className="absolute -right-2 -top-2 size-6 rounded-full border-2 border-background"
                aria-label="Remove image"
              >
                <X size={16} />
              </Button>
            )}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
              accept="image/*"
              aria-label="Upload image file"
            />
          </div>
          {fileName && <p className="mt-2 text-xs text-muted-foreground">{fileName}</p>}
          <div className="sr-only" aria-live="polite" role="status">
            {previewUrl ? 'Image uploaded and preview available' : 'No image uploaded'}
          </div>
        </div>

        <div className="grid grid-cols-1 min-[320px]:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Input placeholder="Name Product" className="peer ps-9" {...field} />
                    <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 text-muted-foreground/80 peer-disabled:opacity-50">
                      <Pencil size={16} strokeWidth={2} aria-hidden="true" />
                    </div>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Category</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Input placeholder="Category Product" className="peer ps-9" {...field} />
                    <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 text-muted-foreground/80 peer-disabled:opacity-50">
                      <Tag size={16} strokeWidth={2} aria-hidden="true" />
                    </div>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="initial_price"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Initial Price</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Input
                      type="number"
                      min={0}
                      step="0.01"
                      placeholder="Initial Price"
                      className="peer ps-9 tabular-nums"
                      {...field}
                    />
                    <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 text-muted-foreground/80 peer-disabled:opacity-50">
                      <DollarSign size={16} strokeWidth={2} aria-hidden="true" />
                    </div>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="iva"
            render={({ field }) => (
              <FormItem>
                <FormLabel>IVA</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Input
                      type="number"
                      min={0}
                      placeholder="IVA"
                      className="peer ps-9 tabular-nums"
                      {...field}
                    />
                    <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 text-muted-foreground/80 peer-disabled:opacity-50">
                      <Percent size={16} strokeWidth={2} aria-hidden="true" />
                    </div>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="final_price"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Final Price + IVA</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Input
                      type="number"
                      min={0}
                      step="0.01"
                      placeholder="Final Price"
                      className="peer ps-9 tabular-nums"
                      {...field}
                    />
                    <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 text-muted-foreground/80 peer-disabled:opacity-50">
                      <DollarSign size={16} strokeWidth={2} aria-hidden="true" />
                    </div>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="available_quantity"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Available Quantity</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Input
                      type="number"
                      min={0}
                      placeholder="Available Quantity"
                      className="peer ps-9 tabular-nums"
                      {...field}
                    />
                    <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 text-muted-foreground/80 peer-disabled:opacity-50">
                      <CircleCheck size={16} strokeWidth={2} aria-hidden="true" />
                    </div>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="low_stock_threshold"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Low Stock</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Input
                      type="number"
                      min={0}
                      placeholder="Low Stock"
                      className="peer ps-9 tabular-nums"
                      {...field}
                    />
                    <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 text-muted-foreground/80 peer-disabled:opacity-50">
                      <ArrowDown size={16} strokeWidth={2} aria-hidden="true" />
                    </div>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="barcode"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Barcode</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Input placeholder="Barcode" className="peer ps-9 tabular-nums" {...field} />
                    <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 text-muted-foreground/80 peer-disabled:opacity-50">
                      <Barcode size={16} strokeWidth={2} aria-hidden="true" />
                    </div>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <div className="space-y-2">
                  <Textarea
                    maxLength={maxLength}
                    placeholder="Description Product"
                    aria-describedby="characters-left-textarea"
                    className="placeholder:text-sm resize-none"
                    rows={5}
                    max-rows={5}
                    {...field}
                  />
                  <p
                    id="characters-left-textarea"
                    className="mt-2 text-right text-xs text-muted-foreground"
                    role="status"
                    aria-live="polite"
                  >
                    <span className="tabular-nums text-xs">{limit - characterCount}</span>{' '}
                    characters left
                  </p>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="hasDiscount"
              checked={hasDiscount}
              onCheckedChange={(checked) => {
                setHasDiscount(checked as boolean);
              }}
            />
            <Label htmlFor="hasDiscount">Apply Discount Temporary</Label>
          </div>
          {hasDiscount && (
            <div className="flex flex-col space-y-4">
              <FormField
                control={form.control}
                name="discount_amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Amount</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type="number"
                          min={0}
                          className="peer ps-9 tabular-nums"
                          step="0.01"
                          placeholder="Amount"
                          {...field}
                        />
                        <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 text-muted-foreground/80 peer-disabled:opacity-50">
                          <DollarSign size={16} strokeWidth={2} aria-hidden="true" />
                        </div>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="w-full space-y-2">
                <Label>Expiration Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={'outline'}
                      className={clsx(
                        'w-full justify-start text-left font-normal',
                        !expirationDate && 'text-muted-foreground',
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {expirationDate ? format(expirationDate, 'PPP') : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent align="end" className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={expirationDate}
                      onSelect={setExpirationDate}
                      initialFocus
                      disabled={(date) => date < new Date()}
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
          )}
        </div>
        <div className="flex gap-3 items-center">
          <Button type="submit" className="w-full flex gap-1">
            Create Product
          </Button>
        </div>
      </form>
    </Form>
  );
}
