"use client";

import { createContext, useContext, useState } from "react";
import { TypeCreateInventory, TypeUpdateInventory, children } from "@/types";
import {
  searchInventories,
  createInventory,
  updateInventory,
  deleteInventory,
} from "@/endpoint/pos/inventory";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast as sonner } from "sonner";

const CudsInventoryContext = createContext({});

interface Values {
  SearchInventories: (query: string) => Promise<any>;
  CreateInventory: (data: TypeCreateInventory) => Promise<any>;
  UpdateInventory: (data: TypeUpdateInventory) => Promise<any>;
  DeleteInventory: (inventory_id: string) => Promise<any>;
  creatingInventory: boolean;
  updatingInventory: boolean;
}

const CudsInventoryProvider = ({ children }: children) => {
  const [creatingInventory, setCreatingInventory] = useState(false);
  const [updatingInventory, setUpdatngInventory] = useState(false);
  const { data: session }: any = useSession();
  const { push } = useRouter();

  const SearchInventories = async (query: string) => {
    const res = await searchInventories({
      create_by: session?.user?.id,
      query,
    });
    return res.data;
  };

  const CreateInventory = async (data: TypeCreateInventory) => {
    if (creatingInventory) return;
    setCreatingInventory(true);
    const res = await createInventory({
      ...data,
      create_by: session?.user?.id,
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
    <CudsInventoryContext.Provider
      value={{
        SearchInventories,
        CreateInventory,
        UpdateInventory,
        creatingInventory,
        updatingInventory,
        DeleteInventory,
      }}
    >
      {children}
    </CudsInventoryContext.Provider>
  );
};

const useCudsInventory = () => {
  const context = useContext(CudsInventoryContext) as Values;
  return context;
};

export { CudsInventoryProvider, CudsInventoryContext, useCudsInventory };
