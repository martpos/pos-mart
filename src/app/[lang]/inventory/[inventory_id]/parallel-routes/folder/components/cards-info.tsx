'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components';
import { useBasicProductsFolder } from '@/hooks';
import { Anvil, FastForward, FileBox, Files } from 'lucide-react';
import './cards-info.css';

export function CardsInfo() {
  const { basicProducts } = useBasicProductsFolder();
  return (
    <div className="flex w-full max-[780px]:flex-col content-cards gap-2">
      <div className="flex w-full gap-2">
        <Card className="shadow-none bg-muted w-full">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">Basic Product</CardTitle>
            <FastForward className="h-4 w-4 stroke-1 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold">{basicProducts?.totalDocs ?? 0}</div>
          </CardContent>
        </Card>
        <Card className="shadow-none bg-muted w-full">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">Product box/unit</CardTitle>
            <FileBox className="h-4 w-4 stroke-1 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold">0</div>
          </CardContent>
        </Card>
      </div>
      <div className="flex w-full gap-2">
        <Card className="shadow-none bg-muted w-full">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">Product unit/variants</CardTitle>
            <Files className="h-4 w-4 stroke-1 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold">0</div>
          </CardContent>
        </Card>
        <Card className="shadow-none bg-muted w-full">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-normal">Bulk product</CardTitle>
            <Anvil className="h-4 w-4 stroke-1 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold">0</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
