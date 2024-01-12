/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { createContext, useEffect, useState } from "react";
import {
  TypeCreateInventory,
  TypeFetchInventories,
  TypeUpdateInventory,
  children,
} from "@/types";
import {
  findAllInventories,
  createInventory,
  updateInventory,
  findIdInventory,
} from "@/endpoint/pos/inventory";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/use-toast";

const InventoryContext = createContext({});

const InventoryProvider = ({ children }: children) => {
  const [inventories, setInventories] = useState<TypeFetchInventories>();
  const [loadingInventory, setLoadingInventory] = useState(false);
  const [creatingInventory, setCreatingInventory] = useState(false);
  const [updatingInventory, setUpdatngInventory] = useState(false);
  const { data: session }: any = useSession();
  const { push } = useRouter();
  const { toast } = useToast();

  const getInventories = async () => {
    if (session?.user === undefined) return;
    const id = session?.user?._id ?? session?.user?.id;
    const res = await findAllInventories({ create_by: id });
    if (res.data.status === 204) {
      setInventories(res.data.Inventory);
      setLoadingInventory(true);
    }
  };

  const getInventoryById = async (inventory_id: string, create_by: string) => {
    const res = await findIdInventory(inventory_id, create_by);
    return res.data;
  };

  const CreateInventory = async (data: TypeCreateInventory) => {
    if (creatingInventory) return;
    setCreatingInventory(true);
    const res = await createInventory({
      ...data,
      create_by: session?.user?._id ?? session?.user?.id,
    });
    if (res.data.status === 204) {
      setCreatingInventory(false);
      getInventories();
      toast({ title: res.data.message });
      push("/inventory");
    }
  };

  const updateDataInventory = async (data: TypeUpdateInventory) => {
    if (updatingInventory) return;
    setUpdatngInventory(true);
    const res = await updateInventory(data);
    if (res.data.status === 204) {
      getInventories();
      toast({ title: res.data.message });
      setUpdatngInventory(false);
    }
  };

  useEffect(() => {
    if (session?.user !== undefined) {
      getInventories();
    }
  }, [session?.user?._id, session?.user?.id]);

  return (
    <InventoryContext.Provider
      value={{
        getInventories,
        CreateInventory,
        inventories,
        loadingInventory,
        updateDataInventory,
        getInventoryById,
        creatingInventory,
        updatingInventory,
      }}
    >
      {children}
    </InventoryContext.Provider>
  );
};

export { InventoryContext, InventoryProvider };
