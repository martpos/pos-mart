/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { children } from "@/types";
import { createContext, useContext, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { TypeFetchFolders, TypeFolder } from "@/types/folder";
import { getFolders } from "@/endpoint/pos/folder";

interface Values {
  folders: TypeFolder[];
  dataFolders: TypeFetchFolders;
  updateFolders: () => void;
}

const FoldersContext = createContext({});

const FoldersProvider = ({ children }: children) => {
  const [folders, setFolders] = useState<TypeFolder[]>();
  const [dataFolders, setDataFolders] = useState<TypeFetchFolders>();
  const [refresh, setRefresh] = useState(false);
  const { data: session }: any = useSession();

  const updateFolders = () => {
    setRefresh(!refresh);
  };

  const GettingFolders = async () => {
    const data = await getFolders(session?.user?.id);
    setFolders(data?.docs);
    setDataFolders(data);
  };

  useEffect(() => {
    if (session === undefined) return;
    GettingFolders();
  }, [session, refresh]);

  return (
    <FoldersContext.Provider
      value={{
        folders,
        dataFolders,
        updateFolders,
      }}
    >
      {children}
    </FoldersContext.Provider>
  );
};

const useFolders = () => {
  const context = useContext(FoldersContext) as Values;
  return context;
};

export { FoldersProvider, FoldersContext, useFolders };
