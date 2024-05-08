"use client";

import { createProduct } from "@/models";
import { createProductService } from "@/services/pos/product/product.service";
import { ReactNode, createContext, useContext, useState } from "react";
import { toast } from "sonner";

interface ValuesContext {
  createProduct: (product: createProduct) => Promise<void>;
  isCreatingProduct: boolean;
}

const Context = createContext<ValuesContext | null>(null);

const Provider = ({ children }: { children: ReactNode }) => {
  const [isCreatingProduct, setIsCreatingProduct] = useState(false);

  const createProduct = async (product: createProduct) => {
    if (isCreatingProduct) return;
    setIsCreatingProduct(true);
    const data = await createProductService(product);
    toast.success(data.message);
    setIsCreatingProduct(false);
  };

  return (
    <Context.Provider
      value={{
        createProduct,
        isCreatingProduct,
      }}
    >
      {children}
    </Context.Provider>
  );
};

const useValues = () => {
  const context = useContext(Context);
  if (!context) throw new Error("useValues must be used within a Provider");
  return context;
};

export {
  Provider as ProviderProductMethodsCUD,
  useValues as useProductMethodsCUD,
};
