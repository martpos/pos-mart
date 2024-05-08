/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useOpenFolder } from "@/app/[lang]/inventory/[inventory_id]/context/seleted-folder";
import { docsProduct, product } from "@/models";
import { getFolderProductsService } from "@/services/pos/product/product.service";
import {
  ReactNode,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

interface ValuesContext {
  folderProducts: product[] | undefined;
  dataFolderProducts: docsProduct | undefined;
  refreshFolderProducts: () => void;
}

const Context = createContext<ValuesContext | null>(null);

const Provider = ({ children }: { children: ReactNode }) => {
  const [folderProducts, setFolderProducts] = useState<product[]>();
  const [dataFolderProducts, setDataFolderProducts] = useState<docsProduct>();
  const [refresh, setRefresh] = useState(false);
  const { openFolder: folder_id } = useOpenFolder();

  const getFolderProducts = async () => {
    const data = await getFolderProductsService(folder_id);
    setFolderProducts(data.products.docs);
    setDataFolderProducts(data.products);
  };

  const refreshFolderProducts = () => {
    setRefresh(!refresh);
  };

  useEffect(() => {
    if (folder_id !== null) {
      getFolderProducts();
    }
  }, [folder_id, refresh]);

  return (
    <Context.Provider
      value={{
        folderProducts,
        dataFolderProducts,
        refreshFolderProducts,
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

export { Provider as ProviderFolderProducts, useValues as useFolderProducts };
