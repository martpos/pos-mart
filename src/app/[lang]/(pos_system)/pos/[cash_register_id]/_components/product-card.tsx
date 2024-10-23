'use client';

import { FormatPrice } from '@/utilities';
import { ProductsInvoice, usePOSInvoiceStore } from '../store/invoice-store';

export const ProductCard = (props: ProductsInvoice) => {
  const { name, barcode, price_final_plus_iva } = props;
  const { setProduct, calculateInvoice } = usePOSInvoiceStore();
  return (
    <div
      onClick={() => {
        setProduct({ ...props, quantity: 1 });
        calculateInvoice();
      }}
      className="p-4 cursor-pointer dark:bg-card bg-accent overflow-hidden flex items-center gap-3 rounded-md"
    >
      <div className="flex w-full flex-col">
        <p className="w-full text-sm line-clamp-1">{name}</p>
        <p className="text-sm text-muted-foreground line-clamp-1">{barcode}</p>
        <p className="font-semibold line-clamp-1">{FormatPrice(price_final_plus_iva)}</p>
      </div>
    </div>
  );
};
