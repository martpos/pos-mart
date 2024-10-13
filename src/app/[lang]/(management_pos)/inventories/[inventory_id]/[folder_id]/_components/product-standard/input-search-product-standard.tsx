'use client';

import { InputSearch } from '@/components';
import { useProductsByFolderStore } from '@/store';
import { useParams } from 'next/navigation';

export function InputSearchProductStandard() {
  const { getProductsStandard } = useProductsByFolderStore();
  const { folder_id }: { folder_id: string } = useParams();
  return (
    <InputSearch
      onSubmit={(search) => {
        getProductsStandard(folder_id, { search });
      }}
      clear={() => {
        getProductsStandard(folder_id);
      }}
      placeholder="Search product"
    />
  );
}
