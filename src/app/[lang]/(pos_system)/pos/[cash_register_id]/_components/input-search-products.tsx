'use client';

import { Button, InputSearch } from '@/components';
import { useCashRegisterStore } from '@/store';
import { useProductsFromMultipleInventories } from '@/store/products-standard/get-products-standard-from-multi-inventories-store';
import { usePOSInvoiceStore } from '../store/invoice-store';
import { Loader, RotateCw } from 'lucide-react';

export function InputSearchProducts() {
  const { cashRegister } = useCashRegisterStore();
  const {
    getProductsStandard,
    refreshProductsStandard,
    hasRefreshedProductsStandard,
    isLoadingProductsStandard,
    isSearchProductsStandard,
  } = useProductsFromMultipleInventories();
  const { setProduct, calculateInvoice } = usePOSInvoiceStore();

  return (
    <div className="flex items-center gap-4 justify-between w-full">
      <InputSearch
        className="ring-0 ring-ring/0 outline-none"
        icon="ScanBarcode"
        placeholder="Search or scan a product"
        autoFocus
        isSearch={isSearchProductsStandard}
        focusStyles={false}
        onSubmit={(search) => {
          getProductsStandard(cashRegister?.inventories, { search }, (data) => {
            const product = data?.data?.pagination?.docs[0];
            setTimeout(() => {
              if (
                data.data &&
                data.data.pagination.docs.length === 1 &&
                search === product.barcode
              ) {
                setProduct({
                  avaliable_quantity: product.available_quantity,
                  barcode: product.barcode,
                  imagen_url: product.main_image?.url ?? null,
                  initial_price: product.initial_price,
                  iva: product.iva,
                  low_stock_threshold: product.low_stock_threshold,
                  mmid: product.mmid,
                  name: product.name,
                  price_final: product.final_price,
                  price_final_plus_iva: product.final_price_plus_iva,
                  quantity: 1,
                });
                calculateInvoice();
              }
            }, 200);
          });
        }}
        clear={() => {
          getProductsStandard(cashRegister?.inventories);
        }}
      />
      <Button
        disabled={hasRefreshedProductsStandard || isLoadingProductsStandard}
        onClick={() => refreshProductsStandard(cashRegister?.inventories)}
        size="lg"
        variant="outline"
        className="flex max-md:w-10 max-md:h-10 dark:bg-card bg-accent gap-1 items-center"
      >
        {hasRefreshedProductsStandard ? (
          <Loader className="min-w-4 w-4 h-4 animate-spin" />
        ) : (
          <RotateCw className="min-w-4 w-4 h-4" />
        )}
        <span className="max-md:hidden">Refresh</span>
      </Button>
    </div>
  );
}
