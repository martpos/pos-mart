/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { createContext, useState } from "react";
import { TypeCreateInventory, TypeUpdateInventory, children } from "@/types";
import {
  getInventories,
  getAInventory,
  searchInventories,
  createInventory,
  updateInventory,
  deleteInventory,
} from "@/endpoint/pos/inventory";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast as sonner } from "sonner";
import { PlanFree } from "@/subscriptionPlans";

const InventoryContext = createContext({});

const InventoryProvider = ({ children }: children) => {
  const [creatingInventory, setCreatingInventory] = useState(false);
  const [updatingInventory, setUpdatngInventory] = useState(false);
  const { data: session }: any = useSession();
  const { push } = useRouter();

  const GetInventories = async ({
    paginate,
  }: {
    paginate: { page: number | string | undefined | null };
  }) => {
    const res = await getInventories({
      create_by: session?.user?._id ?? session?.user?.id,
      paginate: {
        page: paginate?.page ?? 1,
      },
    });
    return res.data;
  };

  const GetAInventory = async (inventory_id: string) => {
    const res = await getAInventory({
      create_by: session?.user?._id ?? session?.user?.id,
      inventory_id,
    });
    return res.data;
  };

  const SearchInventories = async (query: string) => {
    const res = await searchInventories({
      create_by: session?.user?._id ?? session?.user?.id,
      query,
    });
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

  const UpdateInventory = async (data: TypeUpdateInventory) => {
    setUpdatngInventory(true);
    const res = await updateInventory(data);
    if (res.data.status === 204) {
      setUpdatngInventory(false);
      sonner.success("Inventory updated successfully");
    }
  };

  return (
    <InventoryContext.Provider
      value={{
        GetInventories,
        GetAInventory,
        SearchInventories,
        CreateInventory,
        UpdateInventory,
        creatingInventory,
        updatingInventory,
        DeleteInventory,
      }}
    >
      {children}
    </InventoryContext.Provider>
  );
};

export { InventoryContext, InventoryProvider };
