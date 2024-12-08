'use client';

import { CropImageModal } from '@/components';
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
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useCharacterLimit } from '@/hooks/use-character-limit';
import { useImageUpload } from '@/hooks/use-image-upload';
import {
  useCreateProductStandardStore,
  useFolderProductsStandardStore,
} from '@/store/products-standard';
import { getImageFile } from '@/utilities';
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
  Info,
  Loader,
  Pencil,
  Percent,
  Tag,
} from 'lucide-react';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { ChangeEvent, Dispatch, SetStateAction, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { createProductStandardYupSchema } from '../schemas';

export function FormCreateProductStandard({
  setIsOpenDialog,
}: {
  setIsOpenDialog: Dispatch<SetStateAction<boolean>>;
}) {
  const defaultExpirationDate = () => {
    const today = new Date();
    today.setDate(today.getDate() + 1);
    return today;
  };
  const [expirationDate, setExpirationDate] = useState<Date | undefined>(defaultExpirationDate());
  const [hasDiscount, setHasDiscount] = useState(false);
  const [croppedImage, setCroppedImage] = useState<string | null>(null);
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
  const { folder_id, inventory_id }: { folder_id: string; inventory_id: string } = useParams();
  const { addLocalFolderProductsStandard } = useFolderProductsStandardStore();
  const { createProductStandard, isCreatingProductStandard } = useCreateProductStandardStore();

  const form = useForm<yup.InferType<typeof createProductStandardYupSchema>>({
    resolver: yupResolver(createProductStandardYupSchema),
    context: { hasDiscount },
    defaultValues: {
      name: '',
      category: '',
      initial_price: 0,
      iva: 0,
      final_price: 0,
      available_quantity: 1,
      low_stock_threshold: 5,
      barcode: '',
      discount_amount: 1,
      description: '',
    },
  });

  async function onSubmit(values: yup.InferType<typeof createProductStandardYupSchema>) {
    const main_image = await getImageFile(croppedImage, fileName);

    createProductStandard(
      {
        name: values.name,
        initial_price: values.initial_price,
        final_price: values.final_price,
        iva: values.iva || 0,
        available_quantity: values.available_quantity,
        low_stock_threshold: values.low_stock_threshold,
        barcode: values.barcode,
        description: values.description,
        category: values.category,
        main_image: main_image,
        additional_images: null,
        folder_id: folder_id,
        inventory_id: inventory_id,
        temporary_discount: hasDiscount
          ? {
              discount_amount: hasDiscount ? values.discount_amount || 0 : 0,
              expiration_date: hasDiscount ? expirationDate || new Date() : new Date(),
            }
          : null,
        additional_fees: 0,
      },
      {},
      (res) => {
        if (res && res.code === 201) {
          if (res.data) {
            const doc = res.data.document;
            addLocalFolderProductsStandard({
              ...doc,
              final_price_plus_iva:
                doc.iva > 0 ? doc.final_price + doc.final_price * (doc.iva / 100) : doc.final_price,
            });
            setIsOpenDialog(false);
          }
        }
      },
    );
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
              disabled={isCreatingProductStandard}
              type="button"
              variant="outline"
              className="relative size-24 overflow-hidden p-0"
              onClick={handleThumbnailClick}
              aria-label={previewUrl ? 'Change image' : 'Upload image'}
            >
              {previewUrl ? (
                <Image
                  className="aspect-square w-full h-full object-cover"
                  src={croppedImage || previewUrl}
                  alt="Preview of uploaded image product standard"
                  width={40}
                  height={40}
                  priority={true}
                  quality={100}
                />
              ) : (
                <div aria-hidden="true">
                  <ImageIcon className="opacity-60" size={16} strokeWidth={2} />
                </div>
              )}
            </Button>
            {previewUrl && (
              <CropImageModal
                handleRemove={() => {
                  setCroppedImage(null);
                  handleRemove();
                }}
                onCroppedImage={setCroppedImage}
                image={previewUrl!}
                asChild
              >
                <Button
                  disabled={isCreatingProductStandard}
                  type="button"
                  size="icon"
                  className="absolute -right-2 -top-2 size-6 rounded-full border-2 border-background"
                  aria-label="Remove image"
                >
                  <Pencil className="!w-3 !h-3" />
                </Button>
              </CropImageModal>
            )}
            <input
              type="file"
              ref={fileInputRef}
              onChange={(e) => {
                handleFileChange(e);
                setCroppedImage(null);
              }}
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
                      min={1}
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
                      min={5}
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
              disabled={isCreatingProductStandard}
              id="hasDiscount"
              checked={hasDiscount}
              onCheckedChange={(checked) => {
                if (checked) {
                  form.setValue('discount_amount', 0);
                } else {
                  form.setValue('discount_amount', 1);
                }
                setHasDiscount(checked as boolean);
              }}
            />
            <Label htmlFor="hasDiscount">Apply Discount Temporary</Label>
            <TooltipProvider delayDuration={0}>
              <Tooltip>
                <TooltipTrigger>
                  <Info className="w-[0.85rem] cursor-pointer h-[0.85rem] text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent className="py-3">
                  <div className="flex gap-3">
                    <Info
                      className="mt-0.5 shrink-0 opacity-60"
                      size={16}
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <p className="text-sm mb-0 font-medium">Discount Temporary</p>
                      <p className="text-xs max-w-sm mb-0 text-muted-foreground">
                        Temporary discounts allow you to apply a discount to a product for a limited
                        time. This discount is automatically applied to all sales of the product
                        while it is active, until the set deadline. It is ideal for specific
                        promotions or sales.
                      </p>
                    </div>
                  </div>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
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
                      disabled={isCreatingProductStandard}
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
                      onSelect={(date) => {
                        setExpirationDate(date);
                      }}
                      initialFocus
                      disabled={(date) => {
                        const today = new Date();
                        today.setHours(0, 0, 0, 0);
                        date.setHours(0, 0, 0, 0);
                        return date <= today;
                      }}
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
          )}
        </div>
        <div className="flex gap-3 items-center">
          <Button disabled={isCreatingProductStandard} type="submit" className="w-full flex gap-1">
            {isCreatingProductStandard && <Loader className="w-4 h-4 animate-spin" />}
            {isCreatingProductStandard ? 'Creating...' : 'Create Product'}
          </Button>
        </div>
      </form>
    </Form>
  );
}
