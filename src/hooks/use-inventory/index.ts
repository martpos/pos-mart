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

interface TypeGetInventories {
  create_by: string;
  paginate?: {
    page?: number | string | undefined | null;
  };
}

interface ValuesInventory {
  getInventories: (data: TypeGetInventories) => Promise<any>;
  CreateInventory: (data: TypeCreateInventory) => Promise<any>;
  updateDataInventory: (data: TypeUpdateInventory) => Promise<any>;
  getInventoryById: (inventory_id: string, create_by: string) => Promise<any>;
  DeleteInventory: (inventory_id: string) => Promise<any>;
  SearchInventoryQ: (query: string) => Promise<any>;
  creatingInventory: boolean;
  updatingInventory: boolean;
}

export const FetchingInventoryById = () => {
  const [loadingInventory, setLoadingInventory] = useState(true);
  const [inventory, setInventory] = useState<TypeInventory>();
  const [dataInventory, setDataInventory] = useState<TypeFetchInventoryId>();
  const [refresh, setRefresh] = useState(false);

  const refreshInventory = () => {
    setRefresh(!refresh);
  };

  const { getInventoryById } = useInventory();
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
  }, [session?.user?._id, session?.user?.id, refresh]);
  return {
    loadingInventory,
    inventory,
    dataInventory,
    refreshInventory,
  };
};

export const GetInventories = () => {
  const { getInventories } = useInventory();
  const SearchParams = useSearchParams();
  const inventory_id = SearchParams.get("inventory_page");
  const { data: session }: any = useSession();
  const [refresh, setRefresh] = useState(false);
  const [inventories, setInventories] = useState<TypeInventory[] | undefined>();
  const [dataInventory, setDataInventory] = useState<
    TypeFetchInventories | undefined
  >();

  const refreshInventories = () => {
    setRefresh(!refresh);
  };

  useEffect(() => {
    setInventories(undefined);
    setDataInventory(undefined);
  }, [refresh, inventory_id]);

  useEffect(() => {
    async function fetch() {
      const data = await getInventories({
        create_by: session?.user?._id ?? session?.user?.id,
        paginate: {
          page: inventory_id,
        },
      });
      setInventories(data.Inventory?.docs);
      setDataInventory(data.Inventory);
    }
    if (session?.user !== undefined) {
      fetch();
    }
  }, [inventory_id, session?.user?._id ?? session?.user?.id, refresh]);

  return { refreshInventories, inventories, dataInventory };
};

export const useInventory = () => {
  const context = useContext(InventoryContext) as ValuesInventory;
  const message = "useInventory must be used within a InventoryContext";
  if (!context) throw new Error(message);

  return context;
};
