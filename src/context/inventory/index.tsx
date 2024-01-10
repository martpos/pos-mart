/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { createContext, useEffect, useState } from "react";
import { Inventory, children } from "@/interface";
import {
  findAllInventories,
  createInventory,
  updateInventory,
  UpdateInventory,
  findIdInventory,
} from "@/endpoint/pos/inventory";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/use-toast";

const InventoryContext = createContext({});

const InventoryProvider = ({ children }: children) => {
  const [inventories, setInventories] = useState([]);
  const [loadingInventory, setLoadingInventory] = useState(false);
  const [creatingInventory, setCreatingInventory] = useState(false);
  const [updatingInventory, setUpdatngInventory] = useState(false);
  const { data: session }: any = useSession();
  const { push } = useRouter();
  const { toast } = useToast();

  const findAll = async () => {
    const res = await findAllInventories({
      create_by: session?.user?._id ? session?.user?._id : session?.user?.id,
    });
    if (res.data.status === 204) {
      setInventories(res.data.Inventory.docs);
      setLoadingInventory(true);
    }
  };

  const findByUuid = async (uuid: string, create_by: string) => {
    const res = await findIdInventory(uuid, create_by);
    return res.data;
  };

  const newInventory = async (data: Inventory) => {
    if (creatingInventory) return;
    setCreatingInventory(true);
    const res = await createInventory({
      ...data,
      create_by: session?.user?._id ? session?.user?._id : session?.user?.id,
    });
    if (res.data.status === 204) {
      setCreatingInventory(false);
      findAll();
      toast({ title: res.data.message });
      push("/inventory");
    }
  };

  const updateDataInventory = async (data: UpdateInventory) => {
    if (updatingInventory) return;
    setUpdatngInventory(true);
    const res = await updateInventory(data);
    if (res.data.status === 204) {
      findAll();
      toast({ title: res.data.message });
      setUpdatngInventory(false);
    }
  };

  useEffect(() => {
    if (session?.user !== undefined) {
      findAll();
    }
  }, [session?.user?._id, session?.user?.id]);

  return (
    <InventoryContext.Provider
      value={{
        findAll,
        newInventory,
        inventories,
        loadingInventory,
        updateDataInventory,
        findByUuid,
        creatingInventory,
        updatingInventory,
      }}
    >
      {children}
    </InventoryContext.Provider>
  );
};

export { InventoryContext, InventoryProvider };
