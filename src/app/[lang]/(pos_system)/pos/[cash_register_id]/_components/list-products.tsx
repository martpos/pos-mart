/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { useCashRegisterStore } from '@/store';
import { useProductsFromMultipleInventories } from '@/store/products-standard/get-products-standard-from-multi-inventories-store';
import { useEffect } from 'react';
import { SkeletonProducts } from './skeleton-pos';
import { ScrollArea } from '@/components';
import { ProductCard } from './product-card';

export function ListProducts() {
  const { cashRegister } = useCashRegisterStore();
  const {
    getProductsStandard,
    paginationProductsStandard,
    isLoadingProductsStandard,
    dataProductsStandard,
  } = useProductsFromMultipleInventories();

  useEffect(() => {
    if (dataProductsStandard === undefined) {
      getProductsStandard(cashRegister?.inventories);
    }
  }, [cashRegister?.inventories, dataProductsStandard]);

  if (isLoadingProductsStandard) {
    return <SkeletonProducts />;
  }

  if (dataProductsStandard?.code === 404) {
    return <div>Prodcuts not found</div>;
  }

  return (
    <ScrollArea className="flex-1">
      <div className="w-full grid gap-4 pb-4 max-[1150px]:grid-cols-1 max-[1250px]:grid-cols-2 grid-cols-3">
        {paginationProductsStandard?.docs &&
          paginationProductsStandard.docs.map((product) => {
            return (
              <ProductCard
                key={product.mmid}
                barcode={product.barcode}
                price_final_plus_iva={product.final_price_plus_iva}
                name={product.name}
                initial_price={product.initial_price}
                iva={product.iva}
                mmid={product.mmid}
                price_final={product.final_price}
                quantity={product.available_quantity}
                avaliable_quantity={product.available_quantity}
              />
            );
          })}
      </div>
    </ScrollArea>
  );
}
