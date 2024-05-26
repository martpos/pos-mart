/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { cn, getAInventoryReturn, inventory } from '@/models';
import { deleteInventoryContentService, getAInventoryService } from '@/services/pos/inventory/inventory.service';
import { useParams } from 'next/navigation';
import { createContext, useContext, useEffect, useState } from 'react';
import { toast } from 'sonner';

interface InventoryContextValues {
  inventory: inventory | undefined;
  inventoryData: getAInventoryReturn | undefined;
  refreshInventoryData: () => void;
  deleteInventoryContent: (callback?: () => void) => void;
}

const InventoryContext = createContext<InventoryContextValues | null>(null);

const InventoryProvider = ({ children }: cn) => {
  const { inventory_id }: { inventory_id: string } = useParams();
  const [inventory, setInventory] = useState<inventory>();
  const [inventoryData, setInventoryData] = useState<getAInventoryReturn | undefined>();
  const [refresh, setRefresh] = useState(false);

  const refreshInventoryData = () => {
    setRefresh(!refresh);
  };

  const fetchInventoryData = async () => {
    const data = await getAInventoryService(inventory_id);
    setInventory(data?.inventory);
    setInventoryData(data);
  };

  const deleteInventoryContent = (callback?: () => void) => {
    toast.promise(deleteInventoryContentService(inventory_id), {
      loading: 'Deleting inventory content, please wait...',
      success(data) {
        refreshInventoryData();
        if (callback) {
          callback();
        }
        return data?.message;
      },
      error() {
        return 'Error deleting inventory content';
      },
    });
  };

  useEffect(() => {
    fetchInventoryData();
  }, [refresh, inventory_id]);

  return (
    <InventoryContext.Provider
      value={{
        deleteInventoryContent,
        inventory,
        inventoryData,
        refreshInventoryData,
      }}
    >
      {children}
    </InventoryContext.Provider>
  );
};

const useInventory = () => {
  const context = useContext(InventoryContext);
  if (!context) throw new Error('useInventory must be used within a Provider');
  return context;
};

export { InventoryProvider, useInventory };
