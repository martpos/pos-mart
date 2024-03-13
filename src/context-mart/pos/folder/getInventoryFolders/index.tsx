/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { children } from "@/types";
import { createContext, useContext, useEffect, useState } from "react";
import { getInventoryFolders } from "@/endpoint/pos/folder";
import { useSession } from "next-auth/react";
import { useParams, useSearchParams } from "next/navigation";
import { TypeFetchFolders, TypeFolder } from "@/types/folder";

interface Values {
  inventoryFolders: TypeFolder[];
  dataInventoryFolders: TypeFetchFolders;
  updateInventoryFolders: () => void;
}

const InventoryFoldersContext = createContext({});

const InventoryFoldersProvider = ({ children }: children) => {
  const [inventoryFolders, setInventoryFolders] = useState<TypeFolder[]>();
  const [dataInventoryFolders, setDataInventoryFolders] =
    useState<TypeFetchFolders>();
  const [refresh, setRefresh] = useState(false);
  const { data: session }: any = useSession();
  const { inventory_id }: any = useParams();
  const page = useSearchParams().get("folder_page");

  const updateInventoryFolders = () => {
    setRefresh(!refresh);
  };

  const GettingsInventoryFolders = async () => {
    const data = await getInventoryFolders({
      create_by: session?.user?.id,
      paginate: { page },
      inventory_id,
    });
    setInventoryFolders(data?.docs);
    setDataInventoryFolders(data);
  };

  useEffect(() => {
    setInventoryFolders(undefined);
  }, [page]);

  useEffect(() => {
    if (session === undefined) return;
    GettingsInventoryFolders();
  }, [session, refresh, page]);

  return (
    <InventoryFoldersContext.Provider
      value={{
        inventoryFolders,
        dataInventoryFolders,
        updateInventoryFolders,
      }}
    >
      {children}
    </InventoryFoldersContext.Provider>
  );
};

const useInventoryFolders = () => {
  const context = useContext(InventoryFoldersContext) as Values;
  return context;
};

export {
  InventoryFoldersProvider,
  InventoryFoldersContext,
  useInventoryFolders,
};
