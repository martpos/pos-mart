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
import { useParams, useSearchParams } from "next/navigation";

interface ValuesInventory {
  GetInventories: ({
    paginate,
  }: {
    paginate: { page: number | string | undefined | null };
  }) => Promise<any>;
  GetAInventory: (inventory_id: string) => Promise<any>;
  SearchInventories: (query: string) => Promise<any>;
  CreateInventory: (data: TypeCreateInventory) => Promise<any>;
  UpdateInventory: (data: TypeUpdateInventory) => Promise<any>;
  DeleteInventory: (inventory_id: string) => Promise<any>;
  creatingInventory: boolean;
  updatingInventory: boolean;
}

export const useInventory = () => {
  const context = useContext(InventoryContext) as ValuesInventory;
  const message = "useInventory must be used within a InventoryContext";
  if (!context) throw new Error(message);

  return context;
};

export const useGetAInventory = () => {
  const [loadingInventory, setLoadingInventory] = useState(true);
  const [inventory, setInventory] = useState<TypeInventory>();
  const [dataInventory, setDataInventory] = useState<TypeFetchInventoryId>();
  const [refresh, setRefresh] = useState(false);

  const refreshInventory = () => {
    setRefresh(!refresh);
  };

  const { GetAInventory } = useInventory();
  const { data: session }: any = useSession();
  const params: any = useParams();

  useEffect(() => {
    async function fetchingInventory() {
      const data = await GetAInventory(params.inventory_id);
      setInventory(data.inventory);
      setLoadingInventory(false);
      setDataInventory(data);
    }
    if (session?.user !== undefined) {
      fetchingInventory();
    }
  }, [session, refresh]);
  return {
    loadingInventory,
    inventory,
    dataInventory,
    refreshInventory,
  };
};

export const useGetInventories = () => {
  const { GetInventories } = useInventory();
  const SearchParams = useSearchParams();
  const inventory_id = SearchParams.get("inventory_page");
  const { data: session }: any = useSession();
  const [refresh, setRefresh] = useState(false);
  const [inventories, setInventories] = useState<TypeInventory[] | undefined>();
  const [dataInventory, setDataInventory] = useState<
    TypeFetchInventories | undefined
  >();

  const refreshInventories = () => {
    setTimeout(() => {
      setRefresh(!refresh);
    }, 10000);
  };

  useEffect(() => {
    setInventories(undefined);
    setDataInventory(undefined);
  }, [refresh, inventory_id]);

  useEffect(() => {
    async function fetch() {
      const data = await GetInventories({
        paginate: {
          page: inventory_id,
        },
      });
      setInventories(data?.Inventory?.docs);
      setDataInventory(data?.Inventory);
    }
    if (session?.user !== undefined) {
      fetch();
    }
  }, [inventory_id, session?.user?._id ?? session?.user?.id, refresh]);

  return { refreshInventories, inventories, dataInventory };
};
