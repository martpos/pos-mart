'use client';

import { InputSearch } from '@/components';
import { useCashRegisterStore } from '@/store';
import { useProductsFromMultipleInventories } from '@/store/products-standard/get-products-standard-from-multi-inventories-store';

export function InputSearchProducts() {
  const { cashRegister } = useCashRegisterStore();
  const { getProductsStandard } = useProductsFromMultipleInventories();
  return (
    <div>
      <InputSearch
        className="ring-0 ring-ring/0 outline-none"
        icon="ScanBarcode"
        placeholder="Search or scan a product"
        autoFocus
        focusStyles={false}
        onSubmit={(search) => {
          getProductsStandard(cashRegister?.inventories, { search });
        }}
        clear={() => {
          getProductsStandard(cashRegister?.inventories);
        }}
      />
    </div>
  );
}
