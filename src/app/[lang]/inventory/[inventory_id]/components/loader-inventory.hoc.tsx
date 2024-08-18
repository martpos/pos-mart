'use client';

import { Render } from '@/components';
import { useInventory } from '@/hooks';
import { cn } from '@/models';
import { Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useDocumentTitle } from 'usehooks-ts';

export function LoaderInventoryHoc({ children }: cn) {
  const { inventory, inventoryData } = useInventory();
  const [titleDocument, setTitleDocument] = useState('Inventories • Mart POS');
  let isErrors = inventoryData?.code === 401 || inventoryData?.code === 404;
  useDocumentTitle(titleDocument);

  useEffect(() => {
    if (isErrors) {
      setTitleDocument(`${inventoryData?.message} • Mart POS`);
      return;
    }
  }, [inventoryData, isErrors]);

  return (
    <Render
      condition={inventory !== undefined}
      failed={
        <div className="w-full h-[400px] flex justify-center items-center">
          <Loader2 className="stroke-1 animate-spin" />
        </div>
      }
    >
      <Render condition={!isErrors} failed={<span>{inventoryData?.message}</span>}>
        {children}
      </Render>
    </Render>
  );
}
