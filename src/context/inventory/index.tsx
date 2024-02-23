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
  deleteInventory,
} from "@/endpoint/pos/inventory";
import { useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useToast } from "@/components/ui/use-toast";
import { toast as sonner } from "sonner";

const InventoryContext = createContext({});

const InventoryProvider = ({ children }: children) => {
  const [inventories, setInventories] = useState<
    TypeFetchInventories | undefined
  >();
  const [loadingInventory, setLoadingInventory] = useState(false);
  const [creatingInventory, setCreatingInventory] = useState(false);
  const [updatingInventory, setUpdatngInventory] = useState(false);
  const [refresh, setRefresh] = useState(false);
  const { data: session }: any = useSession();
  const { push } = useRouter();
  const { toast } = useToast();
  const SearchParams = useSearchParams();
  const inventory_page = SearchParams.get("inventory_page");

  const Refresh = () => {
    setRefresh(!refresh);
  };

  const getInventories = async () => {
    const id = session?.user?._id ?? session?.user?.id;
    const res = await findAllInventories({
      create_by: id,
      paginate: {
        page: Number(inventory_page) ?? 1,
      },
    });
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
      Refresh();
      sonner.success(res.data.message, {
        description: "You have successfully created an inventory, view it!",
        action: {
          label: "See",
          onClick: () => {
            push(`/inventories/${res.data.Inventory.uuid}`);
          },
        },
        cancel: {
          label: "later",
        },
        duration: 5000,
      });
    }
  };

  const DeleteInventory = async (inventory_id: string) => {
    sonner.promise(deleteInventory(inventory_id), {
      loading: "Deleted Inventory",
      success: () => {
        Refresh();
        return "Inventory deleted successfully";
      },
      error: "Error deleting inventory",
    });
  };

  const updateDataInventory = async (data: TypeUpdateInventory) => {
    setUpdatngInventory(true);
    const res = await updateInventory(data);
    if (res.data.status === 204) {
      setUpdatngInventory(false);
      Refresh();
      sonner.success("Inventory updated successfully");
    }
  };

  useEffect(() => {
    setInventories(undefined);
  }, [refresh, inventory_page]);

  useEffect(() => {
    if (session?.user !== undefined) {
      getInventories();
    }
  }, [session?.user?._id, session?.user?.id, refresh, inventory_page]);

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
        DeleteInventory,
        Refresh,
      }}
    >
      {children}
    </InventoryContext.Provider>
  );
};

export { InventoryContext, InventoryProvider };
