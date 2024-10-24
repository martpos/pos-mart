'use client';

import { Button, ScrollArea } from '@/components';
import {
  AlertTriangle,
  Info,
  Minus,
  Plus,
  ScanBarcode,
  ShoppingBasket,
  ShoppingCart,
  Tag,
  Trash,
  Trash2,
} from 'lucide-react';
import { InputSearchProducts, InvoiceForm, ListProducts, SimplifiedInvoice } from './_components';
import { ProductsHeader } from './_components/products-header';
import { usePOSInvoiceStore, ProductsInvoice } from './store/invoice-store';
import { FormatPrice } from '@/utilities';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import Image from 'next/image';
import clsx from 'clsx';

const InvoiceProduct = (props: ProductsInvoice) => {
  const {
    name,
    price_final_plus_iva,
    quantity,
    mmid,
    imagen_url,
    avaliable_quantity,
    low_stock_threshold,
  } = props;
  const { removeProduct, decreaseProductQuantity, setProduct, calculateInvoice } =
    usePOSInvoiceStore();

  const hasExceededAmount = quantity > avaliable_quantity;
  const hasLowStockThreshold = !hasExceededAmount && quantity >= low_stock_threshold;

  return (
    <div className="border-b rounded-t-md overflow-hidden last:border-b-0 dark:border-muted/50 w-full flex flex-col gap-3">
      <div
        className={clsx('p-2 flex flex-col gap-1 w-full items-start', {
          'bg-card': hasExceededAmount,
        })}
      >
        <div className="flex gap-3 w-full items-start">
          {imagen_url ? (
            <div className="w-[72px] overflow-hidden h-[72px] min-w-[72px] flex items-center justify-center bg-accent dark:bg-card rounded-lg">
              <Image
                alt={'Imagen ' + name}
                src={imagen_url}
                className="w-[60px] h-[60px] rounded-md"
                priority
                width={60}
                height={60}
              />
            </div>
          ) : (
            <span className="w-[72px] h-[72px] min-w-[72px] flex items-center justify-center bg-accent dark:bg-card rounded-lg">
              <Tag className="w-4 h-4" />
            </span>
          )}
          <div className="flex w-full flex-col">
            <p className="text-sm w-full line-clamp-1">{name}</p>
            <p className="w-full text-sm line-clamp-1">{FormatPrice(price_final_plus_iva)}</p>
            <div className="flex justify-between items-center gap-3">
              <div className="flex min-w-8 items-center gap-2">
                <Button
                  onClick={() => {
                    decreaseProductQuantity(mmid, 1);
                    calculateInvoice();
                  }}
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6"
                >
                  <Minus className="h-3 w-3" />
                </Button>
                <span className="min-w-4 w-8 text-center">{quantity}</span>
                <Button
                  onClick={() => {
                    setProduct({ ...props, quantity: 1 });
                    calculateInvoice();
                  }}
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6"
                >
                  <Plus className="h-3 w-3" />
                </Button>
              </div>
              <div className="flex items-center space-x-1">
                <Button
                  onClick={() => {
                    removeProduct(mmid);
                    calculateInvoice();
                  }}
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                >
                  <Trash2 className="h-4 w-4 text-red-500 hover:text-red-500" />
                </Button>
              </div>
            </div>
          </div>
        </div>
        {hasLowStockThreshold && (
          <div className="text-xs text-muted-foreground flex items-center gap-1">
            <Info className="w-4 h-4" />
            <p>We reach the minimum quantity, remember to stock up</p>
          </div>
        )}
        {hasExceededAmount && (
          <div className="text-xs flex items-center gap-1 text-yellow-700 dark:text-yellow-500">
            <AlertTriangle className="w-4 h-4" />
            <p>Quantity sold exceeds what is available in inventory</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default function Page() {
  const { products, subtotal, taxes_amount, total_money, clearInvoice, total_items } =
    usePOSInvoiceStore();

  return (
    <>
      <div className="flex h-[calc(100dvh-110px)] md:pl-[24px]">
        <div className="flex-1 max-md:hidden flex flex-col gap-4 pt-4 md:pr-4">
          <ProductsHeader />
          <InputSearchProducts />
          <ListProducts />
        </div>
        <div className="w-full md:border-l dark:border-muted/80 md:w-[450px] md:min-w-[450px] flex flex-col">
          <div className="flex flex-col gap-3 p-4 border-b w-full">
            <div className="flex justify-between gap-3 items-center w-full">
              <h2 className="text-xl font-semibold">Sales invoice</h2>
              <div className="flex max-md:hidden items-center gap-3">
                <SimplifiedInvoice />
              </div>
            </div>
            <div className="md:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button
                    className="w-full flex items-center justify-start gap-2"
                    variant="secondary"
                  >
                    <ScanBarcode className="w-5 h-5" /> Search or scan a product
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <div className="flex-1 flex flex-col gap-4 pt-4 md:pr-4">
                    <ProductsHeader />
                    <InputSearchProducts />
                    <ListProducts />
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
          <ScrollArea className="flex-1 w-full">
            {products.length === 0 ? (
              <div className="w-full select-none py-20 p-4 flex-col gap-2 flex items-center justify-center text-muted-foreground">
                <ShoppingBasket className="w-10 h-10" />
                <p className="px-10 max-w-[300px] text-center">
                  Here you will see the products you choose in your next sale
                </p>
              </div>
            ) : (
              <div className="p-4 space-y-3 w-full">
                {products
                  .sort((a, b) => {
                    const aHasExceededAmount = a.quantity > a.avaliable_quantity;
                    const aHasLowStockThreshold =
                      !aHasExceededAmount && a.quantity >= a.low_stock_threshold;
                    const bHasExceededAmount = b.quantity > b.avaliable_quantity;
                    const bHasLowStockThreshold =
                      !bHasExceededAmount && b.quantity >= b.low_stock_threshold;

                    if (aHasExceededAmount !== bHasExceededAmount) {
                      return aHasExceededAmount ? -1 : 1;
                    }
                    if (aHasLowStockThreshold !== bHasLowStockThreshold) {
                      return aHasLowStockThreshold ? -1 : 1;
                    }
                    return b.avaliable_quantity - a.avaliable_quantity;
                  })
                  .map((product, index) => (
                    <InvoiceProduct key={index} {...product} />
                  ))}
              </div>
            )}
          </ScrollArea>
          <div className="border-t dark:border-muted/80 p-4">
            <ul className="space-y-2 dark:bg-card bg-accent rounded-md p-3">
              <li className="flex text-sm justify-between items-center">
                <p className="text-muted-foreground">Products</p>
                <span>{total_items}</span>
              </li>
              <li className="flex text-sm justify-between items-center">
                <p className="text-muted-foreground">Subtotal</p>
                <span>{FormatPrice(subtotal)}</span>
              </li>
              <li className="flex text-sm justify-between items-center">
                <p className="text-muted-foreground">Taxes</p>
                <span>{FormatPrice(taxes_amount)}</span>
              </li>
              <div className="border-b border-dashed" />
              <li className="flex text-xl font-semibold justify-between items-center">
                <p>Total</p>
                <span>{FormatPrice(total_money)}</span>
              </li>
            </ul>
            <div className="mt-3 flex justify-between gap-3">
              <Button
                disabled={products.length === 0}
                onClick={clearInvoice}
                size="icon"
                variant="destructive"
                className="min-w-10 w-10 h-10"
              >
                <Trash className="w-4 h-5" />
              </Button>
              <InvoiceForm />
            </div>
          </div>
        </div>
      </div>
      <div className="h-[50px] px-4 md:pl-[24px] flex gap-2 items-center text-sm text-muted-foreground border-t dark:border-muted/80 dark:bg-card bg-accent w-full">
        <ShoppingCart className="w-4 h-4" /> Main Sale
      </div>
    </>
  );
}
