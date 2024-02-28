"use client";

import { createContext, useState } from "react";
import {
  createProduct,
  deleteProduct,
  searchFolderProducts,
  deleteFolderProduct,
  searchInventoryProducts,
  searchAllProducts,
  deleteInventoryProduct,
  searchProductQ,
} from "@/endpoint/pos/product";
import { children } from "@/types";
import { useSession } from "next-auth/react";
import { toast } from "sonner";

export interface CreateProduct {
  name: string;
  description: string;
  code: string;
  quantity: number;
  initial_cost: number;
  base_price: number;
  taxes: string;
  final_price: number;
  category: string;
  inventory_id: string;
  folder_id: string;
}

export const productContext = createContext({});

export const ProductProvider = ({ children }: children) => {
  const { data: session }: any = useSession();
  const [creatingProduct, setCreatingProduct] = useState(false);
  const [refresh, setRefresh] = useState(false);

  const refreshProducts = (): void => {
    setRefresh(!refresh);
  };

  const Create = async (data: CreateProduct) => {
    if (creatingProduct) return;
    if (session?.user === undefined) return;
    setCreatingProduct(true);

    const res = await createProduct({
      ...data,
      create_by: session?.user?._id ?? session?.user?.id,
    });
    setCreatingProduct(false);
    return res.data;
  };

  const Delete = async ({ uuid }: { uuid: string }) => {
    toast.promise(deleteProduct(uuid), {
      loading: "Deleting product...",
      success: () => {
        refreshProducts();
        return "Product deleted successfully";
      },
      action: {
        label: "Undo",
        onClick: () => {},
      },
      error: "Error deleting",
    });
  };

  interface TypeSearchFolderProducts {
    folder_uuid: string;
    create_by: string;
    paginate?: {
      page?: number | string | undefined | null;
    };
  }

  const SearchFolderProducts = async ({
    create_by,
    folder_uuid,
    paginate,
  }: TypeSearchFolderProducts) => {
    const res = await searchFolderProducts({
      create_by,
      folder_uuid,
      paginate: {
        page: paginate?.page ?? 1,
      },
    });
    return res.data;
  };

  const SearchInventoryProducts = async (inventory_id: string) => {
    const res = await searchInventoryProducts({
      inventory_id,
      create_by: session?.user?._id ?? session?.user?.id,
    });
    return res.data;
  };

  const SearchAllProducts = async () => {
    const res = await searchAllProducts({
      create_by: session?.user?._id ?? session?.user?.id,
    });
    return res.data;
  };

  const DeleteFolderProduct = async (folder_uuid: string) => {
    toast.promise(
      deleteFolderProduct({
        folder_uuid,
        create_by: session?.user?._id ?? session?.user?.id,
      }),
      {
        loading: "Deleting products",
        success(res) {
          return `${res.data.deletedCount} products were removed`;
        },
        action: {
          label: "Undo",
          onClick: () => {},
        },
        error: "Error deleting",
      }
    );
  };

  const DeleteInventoryProduct = async (inventory_id: string) => {
    toast.promise(
      deleteInventoryProduct({
        inventory_id,
        create_by: session?.user?._id ?? session?.user?.id,
      }),
      {
        loading: "Deleting products",
        success(res) {
          return `${res.data.deletedCount} products were removed`;
        },
        action: {
          label: "Undo",
          onClick: () => {},
        },
        error: "Error deleting",
      }
    );
  };

  const SearchProductQ = async (folder_id: string, query: string) => {
    const res = await searchProductQ(
      session?.user?._id ?? session?.user?.id,
      folder_id,
      query
    );
    return res.data;
  };

  return (
    <productContext.Provider
      value={{
        Create,
        Delete,
        SearchFolderProducts,
        SearchInventoryProducts,
        SearchAllProducts,
        creatingProduct,
        DeleteFolderProduct,
        DeleteInventoryProduct,
        refreshProducts,
        refresh,
        SearchProductQ,
      }}
    >
      {children}
    </productContext.Provider>
  );
};
