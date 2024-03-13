/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { children } from "@/types";
import { createContext, useContext, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useParams, useSearchParams } from "next/navigation";
import { TypeFetchFolders, TypeFolder } from "@/types/folder";
import { TypeFetchProducts, TypeProduct } from "@/types/product";
import { getInventoryProducts } from "@/endpoint/pos/product";

interface Values {
  inventoryProducts: TypeFolder[];
  dataInventoryProducts: TypeFetchFolders;
  updateInventoryProducts: () => void;
}

const InventoryProductsContext = createContext({});

const InventoryProductsProvider = ({ children }: children) => {
  const [inventoryProducts, setInventoryProducts] = useState<TypeProduct[]>();
  const [dataInventoryProducts, setDataInventoryProducts] =
    useState<TypeFetchProducts>();
  const [refresh, setRefresh] = useState(false);
  const { data: session }: any = useSession();
  const { inventory_id }: any = useParams();

  const updateInventoryProducts = () => {
    setRefresh(!refresh);
  };

  const GettingsInventoryProducts = async () => {
    const data = await getInventoryProducts({
      create_by: session?.user?.id,
      inventory_id,
    });
    setInventoryProducts(data?.docs);
    setDataInventoryProducts(data);
  };

  useEffect(() => {
    if (session === undefined) return;
    GettingsInventoryProducts();
  }, [session, refresh]);

  return (
    <InventoryProductsContext.Provider
      value={{
        inventoryProducts,
        dataInventoryProducts,
        updateInventoryProducts,
      }}
    >
      {children}
    </InventoryProductsContext.Provider>
  );
};

const useInventoryProducts = () => {
  const context = useContext(InventoryProductsContext) as Values;
  return context;
};

export {
  InventoryProductsProvider,
  InventoryProductsContext,
  useInventoryProducts,
};
