'use client';

import { Card, CardContent } from '@/components';
import { useSearchInventory } from '@/contexts';
import { useNetworkStatus } from '@/hooks';
import { useInventoriesStore } from '@/store';
import { WifiOff } from 'lucide-react';
import { CardInventory, CardLoading } from './card-inventory';

export function ListInventories() {
  const { inventories, isLoadingInventories, dataInventories } = useInventoriesStore();
  const { isOnline } = useNetworkStatus();
  const { resultsInventory, isSearchInventory } = useSearchInventory();
  const inventoriesRender = isSearchInventory ? [] : (resultsInventory ?? inventories);

  if (!isOnline && isLoadingInventories) {
    return (
      <div className="w-full h-[300px] flex items-center justify-center">
        <p className="text-[#888] text-sm">You are not connected to a network</p>
      </div>
    );
  }

  if (isSearchInventory || isLoadingInventories) {
    return (
      <div className="flex flex-wrap gap-6">
        {!isOnline && (
          <Card className="w-full flex items-center justify-center h-fit shadow-sm p-6">
            <CardContent className="flex h-full items-center justify-center gap-4">
              <WifiOff className="w-7 h-7 text-muted-foreground" />
              <div className="text-muted-foreground">Check your network connection</div>
            </CardContent>
          </Card>
        )}
        <div className="grid w-full gap-5 md:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3, 4, 5].map(() => {
            return <CardLoading key={Math.random()} />;
          })}
        </div>
      </div>
    );
  }

  if (resultsInventory?.length === 0) {
    return (
      <div className="w-full h-[300px] flex items-center justify-center">
        <p className="text-[#888] text-sm">Without results</p>
      </div>
    );
  }

  if (inventories?.length === 0) {
    return (
      <div className="w-full h-[300px] flex items-center justify-center">
        <p className="text-[#888] text-sm">No inventories found.</p>
      </div>
    );
  }

  if (dataInventories && dataInventories.code !== 204) {
    return (
      <div className="w-full h-[300px] flex items-center justify-center">
        <p className="text-red-500/80 text-sm">{dataInventories.message || 'Unexpected error'}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-6">
      {!isOnline && (
        <Card className="w-full rounded-lg flex items-center justify-center h-[150px] shadow-sm p-6">
          <CardContent className="flex w-full h-full items-center justify-center gap-4">
            <WifiOff className="w-7 h-7 text-muted-foreground" />
            <div className="text-muted-foreground">Check your network connection</div>
          </CardContent>
        </Card>
      )}
      <div className="grid w-full gap-5 md:grid-cols-2 xl:grid-cols-3">
        {inventoriesRender &&
          inventoriesRender?.map(({ uuid, name, createdAt }) => {
            return <CardInventory key={uuid} name={name} uuid={uuid} createdAt={createdAt} />;
          })}
      </div>
    </div>
  );
}
