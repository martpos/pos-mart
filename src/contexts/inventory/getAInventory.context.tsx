/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import {
  cn,
  editInventoryProps,
  getAInventoryReturn,
  inventory,
} from "@/models";
import {
  deleteInventoryContentService,
  editInventoryService,
  getAInventoryService,
} from "@/services/pos/inventory/inventory.service";
import { useParams } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "sonner";

interface ValuesGetAInventory {
  inventory: inventory | undefined;
  inventoryData: getAInventoryReturn | undefined;
  refreshInventory: () => void;
  editInventory: (inventory: editInventoryProps) => Promise<void>;
  deleteInventoryContent(callback?: () => void): void;
}

const InventoryContext = createContext<ValuesGetAInventory | null>(null);

const InventoryProvider = ({ children }: cn) => {
  const [inventory, setInventory] = useState<inventory>();
  const [inventoryData, setInventoryData] = useState<
    getAInventoryReturn | undefined
  >();
  const [refresh, setRefresh] = useState(false);
  const { inventory_id }: { inventory_id: string } = useParams();

  const refreshInventory = () => {
    setRefresh(!refresh);
  };

  const getInventory = async () => {
    const data = await getAInventoryService(inventory_id);
    setInventory(data?.inventory);
    setInventoryData(data);
  };

  const editInventory = async (inventory: editInventoryProps) => {
    const data = await editInventoryService(inventory, inventory_id);
    if (data.code === 200) {
      toast.success(data.message);
      refreshInventory();
    }
  };

  function deleteInventoryContent(callback?: () => void) {
    toast.promise(deleteInventoryContentService(inventory_id), {
      loading: "Deleting inventory content, please wait...",
      success(data) {
        refreshInventory();
        if (callback) {
          callback();
        }
        return data?.message;
      },
      error() {
        return "Error deleting inventory content";
      },
    });
  }

  useEffect(() => {
    getInventory();
  }, [refresh, inventory_id]);

  return (
    <InventoryContext.Provider
      value={{
        deleteInventoryContent,
        inventory,
        inventoryData,
        refreshInventory,
        editInventory,
      }}
    >
      {children}
    </InventoryContext.Provider>
  );
};

const useInventory = () => {
  const context = useContext(InventoryContext);
  if (!context) throw new Error("useInventory must be used within a Provider");
  return context;
};

export { InventoryProvider, useInventory };
