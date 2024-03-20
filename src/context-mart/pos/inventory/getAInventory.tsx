/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { TypeFetchInventoryId, TypeInventory, children } from "@/types";
import { createContext, useContext, useEffect, useState } from "react";
import { getAInventory } from "@/endpoint/pos/inventory";
import { useSession } from "next-auth/react";
import { useParams } from "next/navigation";

interface Values {
  inventory: TypeInventory;
  dataInventory: TypeFetchInventoryId;
  updateInventory: () => void;
}

const InventoryContext = createContext({});

const InventoryProvider = ({ children }: children) => {
  const [inventory, setInventory] = useState<TypeInventory>();
  const [dataInventory, setDataInventory] = useState<TypeFetchInventoryId>();
  const [refresh, setRefresh] = useState(false);
  const { data: session }: any = useSession();
  const { inventory_id }: any = useParams();

  const updateInventory = () => {
    setTimeout(() => {
      setRefresh(!refresh);
    }, 500);
  };

  const GettingsInventory = async () => {
    const data: any = await getAInventory({
      create_by: session?.user?.id,
      inventory_id: String(inventory_id),
    });
    setInventory(data?.inventory);
    setDataInventory(data);
  };

  useEffect(() => {
    if (session === undefined) return;
    GettingsInventory();
  }, [session, refresh, inventory_id]);

  return (
    <InventoryContext.Provider
      value={{
        inventory,
        dataInventory,
        updateInventory,
      }}
    >
      {children}
    </InventoryContext.Provider>
  );
};

const useInventory = () => {
  const context = useContext(InventoryContext) as Values;
  return context;
};

export { InventoryProvider, InventoryContext, useInventory };
