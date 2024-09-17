'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Checkbox } from '@/components/ui/checkbox';
import { CalendarIcon, Plus, X, Image as ImageIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import Image from 'next/image';

export function NormalProductForm() {
  const [mainImage, setMainImage] = useState<string | null>(null);
  const [additionalImages, setAdditionalImages] = useState<string[]>([]);
  const [expirationDate, setExpirationDate] = useState<Date | undefined>(new Date('2024-10-01'));
  const [hasDiscount, setHasDiscount] = useState(false);

  const handleMainImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setMainImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAdditionalImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAdditionalImages([...additionalImages, reader.result as string]);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeAdditionalImage = (index: number) => {
    setAdditionalImages(additionalImages.filter((_, i) => i !== index));
  };

  return (
    <form className="space-y-8 max-w-2xl px-1 mx-auto py-5 rounded-lg">
      <div className="space-y-2">
        <Label htmlFor="main_image">Main Image</Label>
        <div className="mt-2 flex items-center justify-center border-2 border-dashed border-muted rounded-lg p-6">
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
      <div className="grid grid-cols-1 min-[320px]:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" placeholder="Whole Milk" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Input id="category" placeholder="Dairy" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="initial_price">Initial Price</Label>
          <Input id="initial_price" type="number" step="0.01" placeholder="70" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="vat">IVA</Label>
          <Input
            icon={{
              value: 'Percent',
              className: 'w-3 h-3',
            }}
            id="vat"
            type="number"
            step="0.01"
            max={100}
            min={0}
            placeholder="0"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="final_price">Final Price + IVA</Label>
          <Input id="final_price" type="number" step="0.01" placeholder="70" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="available_quantity">Available Quantity</Label>
          <Input id="available_quantity" type="number" placeholder="100" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="low_stock_threshold">Low Stock Threshold</Label>
          <Input id="low_stock_threshold" type="number" placeholder="20" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="barcode">Barcode</Label>
          <Input
            id="barcode"
            placeholder="Scan Code"
            icon={{
              value: 'ScanBarcode',
            }}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" placeholder="Whole milk in 1 liter presentation." />
      </div>

      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <Checkbox
            id="hasDiscount"
            checked={hasDiscount}
            onCheckedChange={(checked) => setHasDiscount(checked as boolean)}
          />
          <Label htmlFor="hasDiscount">Apply Discount</Label>
        </div>
        {hasDiscount && (
          <div className="space-y-2">
            <div className="flex space-x-4">
              <div className="flex-1">
                <Label htmlFor="discount_amount">Amount</Label>
                <Input id="discount_amount" type="number" step="0.01" defaultValue="0.10" />
              </div>
              <div className="flex-1">
                <Label htmlFor="discount_expiration">Expiration Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={'outline'}
                      className={cn(
                        'w-full justify-start text-left font-normal',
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
          </div>
        )}
      </div>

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
                size="icon"
                variant="destructive"
                className="absolute -top-2 -right-2 w-6 h-6"
                onClick={() => removeAdditionalImage(index)}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          ))}
          {additionalImages.length <= 5 && (
            <div
              className="aspect-square flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-primary transition-colors"
              onClick={() => document.getElementById('additional_images')?.click()}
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

      <Button type="button" className="w-full">
        Create Product
      </Button>
    </form>
  );
}
