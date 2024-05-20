/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { getManyBasicProductsFromAnFolderService } from "@/services/basic-product";
import {
  ReactNode,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { useFolder } from "../folder";
import {
  BasicProduct,
  GetManyBasicProductsResponse,
  PaginateResult,
} from "@/models";

interface ValuesContext {
  basicProducts: PaginateResult<BasicProduct | null> | null;
  basicProductsData: GetManyBasicProductsResponse | null;
  loadingBasicProducts: boolean;
  refreshBasicProducts(): void;
}

const Context = createContext<ValuesContext | null>(null);

const Provider = ({ children }: { children: ReactNode }) => {
  const [basicProducts, setBasicProducts] =
    useState<PaginateResult<BasicProduct | null> | null>(null);
  const [basicProductsData, setBasicProductsData] =
    useState<GetManyBasicProductsResponse | null>(null);
  const [refrehs, setRefrehs] = useState(false);
  const [loadingBasicProducts, setLoadingBasicProducts] = useState(false);
  const { folder } = useFolder();

  const getManyBasicProductsFromAnFolder = async () => {
    if (folder?.uuid) {
      setLoadingBasicProducts(true);
      const data = await getManyBasicProductsFromAnFolderService(folder.uuid);
      setBasicProducts(data.products);
      setBasicProductsData(data);
      setLoadingBasicProducts(false);
    }
  };

  function refreshBasicProducts() {
    setRefrehs(!refrehs);
  }

  useEffect(() => {
    if (folder?.uuid) {
      getManyBasicProductsFromAnFolder();
      return;
    }
    setBasicProducts(null);
    setBasicProductsData(null);
  }, [folder?.uuid, refrehs]);

  return (
    <Context.Provider
      value={{
        basicProducts,
        basicProductsData,
        refreshBasicProducts,
        loadingBasicProducts,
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
  Provider as ProviderManyBasicProductsFolder,
  useValues as useManyBasicProductsFolder,
};
