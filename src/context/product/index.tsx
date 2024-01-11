"use client";

import { createProduct } from "@/endpoint/pos/product";
import { children } from "@/interface";
import { useSession } from "next-auth/react";
import { createContext, useState } from "react";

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
    return res;
  };

  return (
    <productContext.Provider value={{ Create, creatingProduct }}>
      {children}
    </productContext.Provider>
  );
};
