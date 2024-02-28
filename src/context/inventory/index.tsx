/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { createContext, useState } from "react";
import { TypeCreateInventory, TypeUpdateInventory, children } from "@/types";
import {
  findAllInventories,
  createInventory,
  updateInventory,
  findIdInventory,
  deleteInventory,
  searchInventoryQ,
} from "@/endpoint/pos/inventory";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast as sonner } from "sonner";

const InventoryContext = createContext({});

const InventoryProvider = ({ children }: children) => {
  const [creatingInventory, setCreatingInventory] = useState(false);
  const [updatingInventory, setUpdatngInventory] = useState(false);
  const { data: session }: any = useSession();
  const { push } = useRouter();

  interface TypeGetInventories {
    create_by: string;
    paginate?: {
      page?: number | string | undefined | null;
    };
  }

  const getInventories = async ({
    create_by,
    paginate,
  }: TypeGetInventories) => {
    const res = await findAllInventories({
      create_by,
      paginate: {
        page: paginate?.page ?? 1,
      },
    });
    return res.data;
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
      sonner.success("Inventory updated successfully");
    }
  };

  const SearchInventoryQ = async (query: string) => {
    const res = await searchInventoryQ(
      session?.user?._id ?? session?.user?.id,
      query
    );
    return res.data;
  };

  return (
    <InventoryContext.Provider
      value={{
        getInventories,
        CreateInventory,
        updateDataInventory,
        getInventoryById,
        creatingInventory,
        updatingInventory,
        DeleteInventory,
        SearchInventoryQ,
      }}
    >
      {children}
    </InventoryContext.Provider>
  );
};

export { InventoryContext, InventoryProvider };
