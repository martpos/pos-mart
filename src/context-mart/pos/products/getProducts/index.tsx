/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { children } from "@/types";
import { createContext, useContext, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { TypeFetchProducts, TypeProduct } from "@/types/product";
import { getProducts } from "@/endpoint/pos/product";

interface Values {
  products: TypeProduct[];
  dataProducts: TypeFetchProducts;
  updateProducts: () => void;
}

const ProductsContext = createContext({});

const ProductsProvider = ({ children }: children) => {
  const [products, setProducts] = useState<TypeProduct[]>();
  const [dataProducts, setDataProducts] = useState<TypeFetchProducts>();
  const [refresh, setRefresh] = useState(false);
  const { data: session }: any = useSession();

  const updateProducts = () => {
    setRefresh(!refresh);
  };

  const GettingProducts = async () => {
    const data = await getProducts({
      create_by: session?.user?.id,
    });
    setProducts(data?.docs);
    setDataProducts(data);
  };

  useEffect(() => {
    if (session === undefined) return;
    GettingProducts();
  }, [session, refresh]);

  return (
    <ProductsContext.Provider
      value={{
        products,
        dataProducts,
        updateProducts,
      }}
    >
      {children}
    </ProductsContext.Provider>
  );
};

const useProducts = () => {
  const context = useContext(ProductsContext) as Values;
  return context;
};

export { ProductsProvider, ProductsContext, useProducts };
