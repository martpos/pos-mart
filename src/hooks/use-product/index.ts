import { useContext } from "react";
import { productContext, CreateProduct } from "@/context/product";

interface Values {
  Create: (data: CreateProduct) => Promise<any>;
  SearchFolderProducts: (folder_id: string) => Promise<any>;
  creatingProduct: boolean;
}

export const useProduct = () => {
  const context = useContext(productContext) as Values;
  if (!context)
    throw new Error("useProduct must be used within a productContext");
  return context;
};
