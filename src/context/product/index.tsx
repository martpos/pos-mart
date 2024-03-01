"use client";

import { createContext, useState } from "react";
import {
  getProducts,
  getAProduct,
  getFolderProducts,
  getInventoryProducts,
  searchProducts,
  searchFolderProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  deleteFolderProduct,
  deleteInventoryProduct,
  searchInventoryProducts,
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
interface ProductEdit {
  name: string;
  description: string;
  code: string;
  quantity: number;
  initial_cost: number;
  base_price: number;
  taxes: string;
  final_price: number;
  category: string;
  product_id: string;
}

interface TypeGetFolderProducts {
  folder_id: string;
  paginate?: {
    page?: number | string | undefined | null;
  };
}

export const productContext = createContext({});

export const ProductProvider = ({ children }: children) => {
  const { data: session }: any = useSession();
  const [creatingProduct, setCreatingProduct] = useState(false);
  const [refresh, setRefresh] = useState(false);

  const refreshProducts = (): void => {
    setRefresh(!refresh);
  };

  const GetProducts = async () => {
    const res = await getProducts({
      create_by: session?.user?._id ?? session?.user?.id,
    });
    return res.data;
  };
  const GetAProduct = async (product_id: string) => {
    const res = await getAProduct({
      create_by: session?.user?._id ?? session?.user?.id,
      product_id,
    });
    return res.data;
  };
  const GetFolderProducts = async ({
    folder_id,
    paginate,
  }: TypeGetFolderProducts) => {
    const res = await getFolderProducts({
      folder_id,
      create_by: session?.user?._id ?? session?.user?.id,
      paginate: {
        page: paginate?.page ?? 1,
      },
    });
    return res.data;
  };
  const GetInventoryProducts = async (inventory_id: string) => {
    const res = await getInventoryProducts({
      inventory_id,
      create_by: session?.user?._id ?? session?.user?.id,
    });
    return res.data;
  };
  const SearchFolderProducts = async (folder_id: string, query: string) => {
    const res = await searchFolderProducts({
      create_by: session?.user?._id ?? session?.user?.id,
      folder_id,
      query,
    });
    return res.data;
  };
  const SearchInventoryProducts = async (
    inventory_id: string,
    query: string
  ) => {
    const res = await searchInventoryProducts({
      create_by: session?.user?._id ?? session?.user?.id,
      inventory_id,
      query,
    });
    return res.data;
  };
  const SearchProducts = async (query: string) => {
    const res = await searchProducts({
      create_by: session?.user?._id ?? session?.user?.id,
      query,
    });
    return res.data;
  };
  const CreateProduct = async (data: CreateProduct) => {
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
  const UpdateProduct = async (data: ProductEdit) => {
    if (session?.user === undefined) return;
    const res = await updateProduct(data);
    console.log(res);
    return res.data;
  };
  const DeleteProduct = async ({ uuid }: { uuid: string }) => {
    toast.promise(deleteProduct(uuid), {
      loading: "Deleting product...",
      success: () => {
        return "Product deleted successfully";
      },
      action: {
        label: "Undo",
        onClick: () => {},
      },
      error: "Error deleting",
    });
  };
  const DeleteFolderProduct = async (folder_id: string) => {
    toast.promise(
      deleteFolderProduct({
        folder_id,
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

  return (
    <productContext.Provider
      value={{
        GetFolderProducts,
        GetInventoryProducts,
        GetProducts,
        GetAProduct,
        SearchProducts,
        SearchFolderProducts,
        SearchInventoryProducts,
        CreateProduct,
        UpdateProduct,
        DeleteProduct,
        DeleteFolderProduct,
        DeleteInventoryProduct,
        creatingProduct,
        refreshProducts,
        refresh,
      }}
    >
      {children}
    </productContext.Provider>
  );
};
