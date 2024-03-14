/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { TypeFetchInventories, TypeInventory, children } from "@/types";
import { createContext, useContext, useEffect, useState } from "react";
import { getInventories } from "@/endpoint/pos/inventory";
import { useSession } from "next-auth/react";
import { useSearchParams } from "next/navigation";

interface Values {
  inventories: TypeInventory[];
  dataInventories: TypeFetchInventories;
  updateInventories: () => void;
}

const InventoriesContext = createContext({});

const InventoriesProvider = ({ children }: children) => {
  const [inventories, setInventories] = useState<TypeInventory[]>();
  const [dataInventories, setDataInventories] =
    useState<TypeFetchInventories>();
  const [refresh, setRefresh] = useState(false);
  const { data: session }: any = useSession();
  const page = useSearchParams().get("ip");

  const updateInventories = () => {
    setTimeout(() => {
      setRefresh(!refresh);
    }, 500);
  };

  const GettingsInventories = async () => {
    const data = await getInventories({
      create_by: session?.user?.id,
      paginate: { page },
    });
    setInventories(data?.Inventory?.docs);
    setDataInventories(data?.Inventory);
  };

  useEffect(() => {
    setInventories(undefined);
  }, [page]);

  useEffect(() => {
    if (session === undefined) return;
    GettingsInventories();
  }, [session, refresh, page]);

  return (
    <InventoriesContext.Provider
      value={{
        inventories,
        dataInventories,
        updateInventories,
      }}
    >
      {children}
    </InventoriesContext.Provider>
  );
};

const useInventories = () => {
  const context = useContext(InventoriesContext) as Values;
  return context;
};

export { InventoriesProvider, InventoriesContext, useInventories };
