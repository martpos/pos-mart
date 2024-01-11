"use client";

import { createContext, useState } from "react";
import { createProduct, searchFolderProducts } from "@/endpoint/pos/product";
import { children } from "@/interface";
import { useSession } from "next-auth/react";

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

  const SearchFolderProducts = async (folder_uuid: string) => {
    if (session?.user === undefined) return;
    const res = await searchFolderProducts({
      folder_uuid,
      create_by: session?.user?._id ?? session?.user?.id,
    });
    return res.data;
  };

  return (
    <productContext.Provider
      value={{ Create, SearchFolderProducts, creatingProduct }}
    >
      {children}
    </productContext.Provider>
  );
};
