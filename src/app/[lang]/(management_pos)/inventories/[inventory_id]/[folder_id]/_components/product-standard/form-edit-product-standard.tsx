/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Checkbox } from '@/components/ui/checkbox';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { useProductsByFolderStore, useProductStandardStore } from '@/store';
import { yupResolver } from '@hookform/resolvers/yup';
import { format } from 'date-fns';
import { CalendarIcon, Image as ImageIcon, Plus, X } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { formStandardSchema } from './models';
import { updateProductStandardService } from '@/services';
import { UpdatedMainImageProductStandard } from '@/models';
import { useParams } from 'next/navigation';
import { toast } from 'sonner';
import { Render } from '@/components';
import { ProductFormSkeleton } from './product-form-skeleton';

interface Props {
  closedModalFn: () => void;
  product_id: string;
}

export function FormEditStandardProduct({ product_id, closedModalFn }: Props) {
  const [mainImage, setMainImage] = useState<string | null>(null);
  const [additionalImages, setAdditionalImages] = useState<string[]>([]);
  const [mainImageFile, setMainImageFile] = useState<File | null>(null);
  const [additionalImagesFile, setAdditionalImagesFile] = useState<File[] | null>(null);
  const [expirationDate, setExpirationDate] = useState<Date | undefined>(new Date('2024-10-01'));
  const [hasDiscount, setHasDiscount] = useState(false);
  const { getProductStandard, productStandard, resetProductStandardState } = useProductStandardStore();
  const { refreshProductsStandard } = useProductsByFolderStore();
  const { folder_id }: { folder_id: string } = useParams();

  const form = useForm<yup.InferType<typeof formStandardSchema>>({
    resolver: yupResolver(formStandardSchema),
  });

  async function onSubmit(values: yup.InferType<typeof formStandardSchema>) {
    if (productStandard) {
      const temporary_discount = {
        discount_amount: values.discount_amount ?? 0,
        expiration_date: expirationDate ?? new Date(),
      };

      const main_image_updated: UpdatedMainImageProductStandard = {
        type_action_image: mainImage === null ? 'remove' : 'upload',
        main_image_id: productStandard.main_image?.id,
        main_image_file: mainImageFile ?? undefined,
      };

      const main_image = productStandard.main_image?.url !== mainImage ? main_image_updated : undefined;

      await updateProductStandardService(
        product_id,
        {
          name: values.name,
          category: values.category || '',
          initial_price: values.initial_price,
          iva: values.iva!,
          final_price: values.final_price,
          available_quantity: values.available_quantity!,
          low_stock_threshold: values.low_stock_threshold!,
          barcode: values.barcode || '0',
          description: values.description || '',
          temporary_discount: hasDiscount ? temporary_discount : null,
          additional_fees: 0,
          main_image,
        },
        {},
        (data) => {
          if (data.code === 200) {
            refreshProductsStandard(folder_id);
            resetProductStandardState();
            setMainImageFile(null);
            closedModalFn();
          }
        },
      );
    }
  }

  const handleMainImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    setMainImageFile(file || null);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setMainImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  const handleAdditionalImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;

    if (files) {
      const newFilesArray = Array.from(files);

      const currentFiles = additionalImagesFile || [];

      setAdditionalImagesFile([...currentFiles, ...newFilesArray]);

      newFilesArray.forEach((file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setAdditionalImages((prevImages) => [...prevImages, reader.result as string]);
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeAdditionalImage = (index: number) => {
    setAdditionalImages(additionalImages.filter((_, i) => i !== index));
  };

  useEffect(() => {
    getProductStandard(product_id);
  }, []);

  useEffect(() => {
    if (productStandard) {
      const newDefaultValues = {
        name: productStandard.name,
        category: productStandard.category ?? undefined,
        description: productStandard.description ?? undefined,
        final_price: productStandard.final_price,
        initial_price: productStandard.initial_price,
        available_quantity: productStandard.available_quantity,
        barcode: productStandard.barcode,
        iva: productStandard.iva,
        discount_amount: productStandard.temporary_discount ? productStandard.temporary_discount.discount_amount : 0,
        low_stock_threshold: productStandard.low_stock_threshold,
      };

      form.reset(newDefaultValues);

      setMainImage(productStandard.main_image?.url!);
      const AditionalsImages = productStandard.additional_images?.map((i) => {
        return i.url;
      });
      setAdditionalImages(AditionalsImages ?? []);
      setHasDiscount(productStandard.temporary_discount !== null);
      setExpirationDate(
        productStandard.temporary_discount ? new Date(productStandard.temporary_discount.expiration_date) : undefined,
      );
    }
  }, [productStandard]);

  return (
    <Render condition={productStandard !== undefined} failed={<ProductFormSkeleton />}>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 max-w-2xl px-1 mx-auto py-5 rounded-lg">
          {/* Main Image */}
          <div className="space-y-2">
            <div className="flex justify-between w-full">
              <Label htmlFor="main_image">Main Image</Label>
            </div>
            <div className="mt-2 flex items-center justify-center border-2 border-dashed dark:bg-card bg-accent rounded-lg p-6">
              {mainImage ? (
                <div className="relative">
                  <Image
                    width={192}
                    height={192}
                    src={mainImage}
                    alt="Main product"
                    className="max-h-48 rounded aspect-square overflow-hidden object-cover"
                  />
                  <Button
                    type="button"
                    size="icon"
                    variant="destructive"
                    className="absolute -top-2 -right-2 w-6 h-6"
                    onClick={() => setMainImage(null)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ) : (
                <label htmlFor="main_image" className="text-center cursor-pointer">
                  <ImageIcon className="mx-auto h-12 w-12 text-muted-foreground" />
                  <div className="mt-4 flex text-sm leading-6 text-muted-foreground">
                    <div className="relative cursor-pointer rounded-md font-semibold text-primary hover:text-primary-dark">
                      <span>Upload a file</span>
                      <input
                        id="main_image"
                        type="file"
                        accept="image/*"
                        className="sr-only focus:outline-none focus:ring-0 focus:border-none"
                        onChange={handleMainImageUpload}
                      />
                    </div>
                    <p className="pl-1">or drag and drop</p>
                  </div>
                  <div className="text-xs leading-5 text-muted-foreground">PNG, JPG, GIF up to 10MB</div>
                </label>
              )}
            </div>
          </div>

          {/* Inputs */}
          <div className="grid grid-cols-1 min-[320px]:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input autoFocus {...field} />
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
                    <Input {...field} />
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
                    <Input type="number" min={0} step="0.01" {...field} />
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
                    <Input
                      icon={{
                        value: 'Percent',
                      }}
                      type="number"
                      min={0}
                      {...field}
                    />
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
                    <Input type="number" min={0} step="0.01" {...field} />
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
                    <Input type="number" min={0} {...field} />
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
                  <FormLabel>Low Stock Threshold</FormLabel>
                  <FormControl>
                    <Input type="number" min={0} {...field} />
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
                    <Input
                      min={0}
                      type="number"
                      icon={{
                        value: 'ScanBarcode',
                      }}
                      {...field}
                    />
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
                  <Textarea {...field} />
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
                onCheckedChange={(checked) => setHasDiscount(checked as boolean)}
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
                        <Input type="number" min={0} step="0.01" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="w-full">
                  <Label>Expiration Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant={'secondary'}
                        className={cn(
                          'w-full justify-start dark:bg-card border dark:border-muted/50 bg-accent text-left font-normal',
                          !expirationDate && 'text-muted-foreground',
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {expirationDate ? format(expirationDate, 'PPP') : <span>Pick a date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent align="end" className="w-auto p-0">
                      <Calendar mode="single" selected={expirationDate} onSelect={setExpirationDate} initialFocus />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
            )}
          </div>

          {/* Aditionals Images */}
          <div className="space-y-4">
            <Label>Additional Images</Label>
            <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
              {additionalImages.map((img, index) => (
                <div key={index} className="relative aspect-square">
                  <Image
                    width={50}
                    height={50}
                    src={img}
                    alt={`Additional Image ${index + 1}`}
                    className="w-full h-full object-cover rounded-lg"
                    quality={100}
                    priority
                  />
                  <Button
                    type="button"
                    size="icon"
                    variant="destructive"
                    className="absolute -top-2 -right-2 w-6 h-6"
                    onClick={() => removeAdditionalImage(index)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
              {additionalImages.length <= 4 && (
                <div
                  className="aspect-square dark:bg-card bg-accent flex items-center justify-center border-2 border-dashed rounded-lg cursor-pointer hover:border-primary/55 transition-colors"
                  onClick={() => toast.info('This action will be available soon')}
                >
                  <Plus className="w-8 h-8 text-muted-foreground" />
                </div>
              )}
            </div>
            <Input
              id="additional_images"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleAdditionalImageUpload}
            />
          </div>

          <div className="flex gap-3 items-center">
            <Button
              onClick={() => {
                setMainImageFile(null);
                closedModalFn();
              }}
              type="button"
              variant="outline"
              className="w-full"
            >
              Cancel
            </Button>
            <Button type="submit" className="w-full">
              Save Changes
            </Button>
          </div>
        </form>
      </Form>
    </Render>
  );
}
