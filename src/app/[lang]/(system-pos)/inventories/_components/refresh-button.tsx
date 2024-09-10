'use client';

import { Button } from '@/components';
import { useInventories, useNetworkStatus } from '@/hooks';
import { Loader, RefreshCw } from 'lucide-react';

export function RefreshButton() {
  const { isRefreshingInventories, refreshInventories } = useInventories();
  const { isOnline, toastNetwork } = useNetworkStatus();

  return (
    <Button
      onClick={() => {
        isOnline && refreshInventories();
        toastNetwork();
      }}
      variant="outline"
      className="w-10 dark:bg-card bg-accent text-[#888888] min-w-10 h-10 px-0"
    >
      {isRefreshingInventories ? (
        <Loader className="w-5 h-5 stroke-[1.5px] animate-spin" />
      ) : (
        <RefreshCw className="w-5 h-5 stroke-[1.5px]" />
      )}
    </Button>
  );
}
