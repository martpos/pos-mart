'use client';

import { Card, CardContent } from '@/components';
import { useInventories, useNetworkStatus } from '@/hooks';
import { WifiOff } from 'lucide-react';
import { CardInventory, CardLoading } from './card-inventory';

export function ListInventories() {
  const { inventories } = useInventories();
  const { isOnline } = useNetworkStatus();

  if (!isOnline && inventories === undefined) {
    return (
      <div className="w-full h-[300px] flex items-center justify-center">
        <p className="text-[#888] text-sm">You are not connected to a network</p>
      </div>
    );
  }

  if (inventories === undefined) {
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
        {[1, 2, 3, 4, 5].map(() => {
          return <CardLoading key={Math.random()} />;
        })}
      </div>
    );
  }

  if (inventories?.docs?.length === 0) {
    return (
      <div className="w-full h-[300px] flex items-center justify-center">
        <p className="text-[#888] text-sm">No inventories found.</p>
      </div>
    );
  }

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
      {inventories &&
        inventories.docs?.map(({ uuid, name, createdAt }) => {
          return <CardInventory key={uuid} name={name} uuid={uuid} createdAt={createdAt} />;
        })}
    </div>
  );
}
