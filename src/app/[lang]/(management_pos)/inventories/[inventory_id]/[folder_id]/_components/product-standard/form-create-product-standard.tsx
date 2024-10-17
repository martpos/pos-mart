/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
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
import { useMartSession } from '@/contexts';
import { cn } from '@/lib/utils';
import { yupResolver } from '@hookform/resolvers/yup';
import { format } from 'date-fns';
import { CalendarIcon, Image as ImageIcon, Loader, Plus, X } from 'lucide-react';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useLocalStorage } from 'usehooks-ts';
import * as yup from 'yup';
import { defaultStandardProduct, formStandardSchema, StandardProductType } from './models';
import { base64ToFile } from '@/utilities';
import { useProductsByFolderStore } from '@/store';
import { toast } from 'sonner';
import { useCreateProductStandardStore } from '@/store/products-standard/create-product-standard-store';

const storageName = 'form-standard-product';

interface Props {
  closedModalFn: () => void;
}

export function FormCreateStandardProduct(props: Props) {
  const [data, setData] = useLocalStorage<StandardProductType>(storageName, defaultStandardProduct);
  const [mainImage, setMainImage] = useState<string | null>(data.main_image ?? null);
  const [additionalImages, setAdditionalImages] = useState<string[]>(data.additional_images ?? []);
  const [mainImageFile, setMainImageFile] = useState<File | null>(null);
  const [additionalImagesFile, setAdditionalImagesFile] = useState<File[] | null>(null);
  const [expirationDate, setExpirationDate] = useState<Date | undefined>(new Date('2024-10-01'));
  const [hasDiscount, setHasDiscount] = useState(false);
  const { session } = useMartSession();
  const {
    folder_id,
    inventory_id,
    lang,
  }: { folder_id: string; inventory_id: string; lang: string } = useParams();
  const { refreshProductsStandard } = useProductsByFolderStore();
  const { createProductStandard, isCreatingProductStandard } = useCreateProductStandardStore();

  const form = useForm<yup.InferType<typeof formStandardSchema>>({
    resolver: yupResolver(formStandardSchema),
    defaultValues: {
      name: data.name ?? '',
      category: data.category ?? '',
      initial_price: data.initial_price ?? 0,
      iva: data.iva ?? 0,
      final_price: data.final_price ?? 0,
      available_quantity: data.available_quantity ?? 0,
      low_stock_threshold: data.low_stock_threshold ?? 0,
      barcode: data.barcode ?? '',
      discount_amount: data.temporary_discount?.discount_amount ?? 0,
      description: data.description ?? '',
    },
  });

  const formWatch = form.watch();

  async function onSubmit(values: yup.InferType<typeof formStandardSchema>) {
    const temporary_discount = {
      discount_amount: values.discount_amount ?? 0,
      expiration_date: expirationDate ?? new Date(),
    };

    await createProductStandard(
      {
        name: values.name,
        category: values.category,
        initial_price: values.initial_price,
        iva: values.iva!,
        final_price: values.final_price,
        available_quantity: values.available_quantity!,
        low_stock_threshold: values.low_stock_threshold!,
        barcode: values.barcode || '0',
        description: values.description,
        temporary_discount: hasDiscount ? temporary_discount : null,
        account_id: session.id,
        additional_fees: 0,
        folder_id,
        inventory_id,
        main_image: mainImageFile,
        additional_images: null,
      },
      { language: lang },
      (data) => {
        if (data.code === 201) {
          refreshProductsStandard(folder_id);
          handleClearForm();
          props.closedModalFn();
        }
      },
    );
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

  const handleClearForm = () => {
    setHasDiscount(false);
    setExpirationDate(new Date('2024-10-01'));
    setAdditionalImages([]);
    setMainImage(null);
    setAdditionalImagesFile(null);
    setMainImageFile(null);

    form.reset({
      name: '',
      category: '',
      initial_price: 0,
      iva: 0,
      final_price: 0,
      available_quantity: 0,
      low_stock_threshold: 0,
      barcode: '',
      discount_amount: 0,
      description: '',
    });

    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(storageName);
    }

    setData({});
  };

  const removeAdditionalImage = (index: number) => {
    setAdditionalImages(additionalImages.filter((_, i) => i !== index));
  };

  useEffect(() => {
    const temporary_discount = {
      discount_amount: formWatch.discount_amount ?? 0,
      expiration_date: expirationDate ?? new Date(),
    };

    if (!mainImageFile && data.main_image) {
      const mainImageFile = base64ToFile(data.main_image, 'main-image.jpg', 'image/jpeg');
      setMainImageFile(mainImageFile);
    }

    if (!additionalImagesFile && data.additional_images) {
      const additionalImageFiles = data.additional_images.map((img, index) =>
        base64ToFile(img, `additional-image-${index}.jpg`, 'image/jpeg'),
      );
      setAdditionalImagesFile(additionalImageFiles);
    }

    const standardProductData: StandardProductType = {
      name: formWatch.name,
      category: formWatch.category,
      initial_price: formWatch.initial_price,
      iva: formWatch.iva,
      final_price: formWatch.final_price,
      available_quantity: formWatch.available_quantity,
      low_stock_threshold: formWatch.low_stock_threshold,
      barcode: formWatch.barcode || '',
      description: formWatch.description || '',
      temporary_discount: hasDiscount ? temporary_discount : null,
      main_image: mainImage,
      additional_images: additionalImages,
    };

    if (typeof window !== 'undefined') {
      window.localStorage.setItem(storageName, JSON.stringify(standardProductData));
    }
  }, [formWatch, expirationDate, hasDiscount]);

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-8 max-w-2xl px-1 mx-auto py-5 rounded-lg"
      >
        {/* Main Image */}
        <div className="space-y-2">
          <div className="flex justify-between w-full">
            <Label htmlFor="main_image">Main Image</Label>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button type="button" className="text-blue-500 p-0 h-fit" variant="link">
                  Clear all
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>{"You're sure?"}</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action will clear the form to start again.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel className="w-full sm:w-fit">Cancel</AlertDialogCancel>
                  <AlertDialogAction className="w-full sm:w-fit" onClick={handleClearForm}>
                    Clear all
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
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
                <div className="text-xs leading-5 text-muted-foreground">
                  PNG, JPG, GIF up to 10MB
                </div>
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
                  <Input {...field} />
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
                    <Calendar
                      mode="single"
                      selected={expirationDate}
                      onSelect={setExpirationDate}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
          )}
        </div>

        {/* Aditionals Images */}
        <div className="space-y-4">
          <Label>Additional Images</Label>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {additionalImages.map((img, index) => (
              <div key={index} className="relative aspect-square">
                <Image
                  width={50}
                  height={50}
                  src={img}
                  alt={`Additional ${index + 1}`}
                  className="w-full h-full object-cover rounded-lg"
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
          <Button disabled={isCreatingProductStandard} type="submit" className="w-full flex gap-1">
            {isCreatingProductStandard && <Loader className="w-4 h-4 stroke-1 animate-spin" />}
            Create Product
          </Button>
        </div>
      </form>
    </Form>
  );
}
