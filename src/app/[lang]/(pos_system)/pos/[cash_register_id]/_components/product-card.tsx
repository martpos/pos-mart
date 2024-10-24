'use client';

import { FormatPrice } from '@/utilities';
import { ProductsInvoice, usePOSInvoiceStore } from '../store/invoice-store';
import Image from 'next/image';
import { Tag } from 'lucide-react';

export const ProductCard = (props: ProductsInvoice) => {
  const { name, barcode, price_final_plus_iva, imagen_url } = props;
  const { setProduct, calculateInvoice } = usePOSInvoiceStore();
  return (
    <div
      onClick={() => {
        setProduct({ ...props, quantity: 1 });
        calculateInvoice();
      }}
      className="p-4 select-none cursor-pointer dark:bg-card bg-accent overflow-hidden flex items-center gap-3 rounded-md"
    >
      {imagen_url ? (
        <div className="w-[72px]  overflow-hidden h-[72px] min-w-[72px] flex items-center justify-center bg-accent dark:bg-card rounded-md">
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
        <span className="w-[72px] h-[72px] min-w-[72px] flex items-center justify-center bg-accent dark:bg-card rounded-md">
          <Tag className="w-4 h-4" />
        </span>
      )}
      <div className="flex w-full flex-col">
        <p className="w-full text-sm line-clamp-1">{name}</p>
        <p className="text-sm text-muted-foreground line-clamp-1">{barcode}</p>
        <p className="font-semibold line-clamp-1">{FormatPrice(price_final_plus_iva)}</p>
      </div>
    </div>
  );
};
