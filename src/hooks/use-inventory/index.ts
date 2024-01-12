import { useContext } from "react";
import { InventoryContext } from "@/context/inventory";
import { TypeCreateInventory, TypeUpdateInventory } from "@/types";
import { TypeFetchInventories } from "@/types";

interface ValuesInventory {
  getInventories: () => Promise<any>;
  CreateInventory: (data: TypeCreateInventory) => Promise<any>;
  updateDataInventory: (data: TypeUpdateInventory) => Promise<any>;
  getInventoryById: (inventory_id: string, create_by: string) => Promise<any>;
  inventories: TypeFetchInventories;
  creatingInventory: boolean;
  loadingInventory: boolean;
  updatingInventory: boolean;
}

export const useInventory = () => {
  const context = useContext(InventoryContext) as ValuesInventory;
  if (!context)
    throw new Error("useInventory must be used within a InventoryContext");
  return context;
};
