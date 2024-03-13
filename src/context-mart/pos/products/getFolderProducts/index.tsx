/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { children } from "@/types";
import { createContext, useContext, useEffect, useState } from "react";
import { getFolderProducts } from "@/endpoint/pos/product";
import { useSession } from "next-auth/react";
import { useParams, useSearchParams } from "next/navigation";
import { TypeFetchProducts, TypeProduct } from "@/types/product";

interface Values {
  folderProducts: TypeProduct[];
  dataFolderProducts: TypeFetchProducts;
  updateFolderProducts: () => void;
}

const FolderProductsContext = createContext({});

const FolderProductsProvider = ({ children }: children) => {
  const [folderProducts, setFolderProducts] = useState<TypeProduct[]>();
  const [dataFolderProducts, setDataFolderProducts] =
    useState<TypeFetchProducts>();
  const [refresh, setRefresh] = useState(false);
  const { data: session }: any = useSession();
  const { folder_id }: any = useParams();
  const page = useSearchParams().get("pp");

  const updateFolderProducts = () => {
    setRefresh(!refresh);
  };

  const GettingsProductsFolders = async () => {
    const data = await getFolderProducts({
      create_by: session?.user?.id,
      paginate: { page },
      folder_id,
    });
    setFolderProducts(data?.docs);
    setDataFolderProducts(data);
  };

  useEffect(() => {
    setFolderProducts(undefined);
  }, [page]);

  useEffect(() => {
    if (session === undefined) return;
    GettingsProductsFolders();
  }, [session, refresh, page]);

  return (
    <FolderProductsContext.Provider
      value={{
        folderProducts,
        dataFolderProducts,
        updateFolderProducts,
      }}
    >
      {children}
    </FolderProductsContext.Provider>
  );
};

const useFolderProducts = () => {
  const context = useContext(FolderProductsContext) as Values;
  return context;
};

export { FolderProductsProvider, FolderProductsContext, useFolderProducts };
