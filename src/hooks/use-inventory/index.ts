/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useContext, useEffect, useState } from "react";
import { InventoryContext } from "@/context/inventory";
import {
  TypeCreateInventory,
  TypeFetchInventoryId,
  TypeInventory,
  TypeUpdateInventory,
} from "@/types";
import { TypeFetchInventories } from "@/types";
import { useSession } from "next-auth/react";
import { useParams } from "next/navigation";

interface ReturnFechingInventory {
  loadingInventory: boolean;
  inventory: TypeInventory | undefined;
  dataInventory: TypeFetchInventoryId | undefined;
}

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

export const FetchingInventoryById = (): ReturnFechingInventory => {
  const [loadingInventory, setLoadingInventory] = useState(true);
  const [inventory, setInventory] = useState<TypeInventory>();
  const [dataInventory, setDataInventory] = useState<TypeFetchInventoryId>();

  const { getInventoryById, updateDataInventory } = useInventory();
  const { data: session }: any = useSession();
  const params: any = useParams();

  useEffect(() => {
    async function fetchingInventory() {
      const data = await getInventoryById(
        params.inventory_id,
        session?.user?._id ? session?.user?._id : session?.user?.id
      );
      setInventory(data.inventory);
      setLoadingInventory(false);
      setDataInventory(data);
    }
    if (session?.user !== undefined) {
      fetchingInventory();
    }
  }, [session?.user?._id, session?.user?.id, updateDataInventory]);
  return {
    loadingInventory,
    inventory,
    dataInventory,
  };
};

export const useInventory = () => {
  const context = useContext(InventoryContext) as ValuesInventory;
  const message = "useInventory must be used within a InventoryContext";
  if (!context) throw new Error(message);

  return context;
};
