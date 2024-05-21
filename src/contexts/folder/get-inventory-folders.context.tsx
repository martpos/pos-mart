/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { cn, folder, returnFolders } from "@/models";
import { getInventoryFoldersService } from "@/services/pos/folder";
import { deleteInventoryFolderService } from "@/services/pos/folder/folder.service";
import { useParams } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "sonner";

interface ValuesInventoryFolders {
  folders: folder[] | undefined;
  recentFolders: folder[] | undefined;
  dataFolders: returnFolders | undefined;
  deleteInventoryFolders: () => Promise<void>;
  refreshFolders: () => void;
}

const Context = createContext<ValuesInventoryFolders | null>(null);

const ProviderInventoryFolders = ({ children }: cn) => {
  const [folders, setFolders] = useState<folder[] | undefined>();
  const [recentFolders, setRecentFolders] = useState<folder[] | undefined>();
  const [dataFolders, setDataFolders] = useState<returnFolders | undefined>();
  const [refresh, setRefresh] = useState(false);
  const { inventory_id }: { inventory_id: string } = useParams();

  const refreshFolders = () => {
    setRefresh(!refresh);
  };

  const getFolders = async () => {
    const data = await getInventoryFoldersService(inventory_id);
    if (data?.code === 200) {
      setFolders(data?.folders.docs);
      setDataFolders(data);
    }
  };

  const getRecentFolders = async () => {
    const data = await getInventoryFoldersService(inventory_id, [
      { name: "limit", value: 1 },
    ]);
    if (data?.code === 200) {
      setRecentFolders(data?.folders.recent);
    }
  };

  const deleteInventoryFolders = async () => {
    const data = await deleteInventoryFolderService(inventory_id);
    if (data?.code === 200) {
      toast.success(data.message);
      refreshFolders();
    }
  };

  useEffect(() => {
    getFolders();
    getRecentFolders();
  }, [refresh]);

  return (
    <Context.Provider
      value={{
        folders,
        dataFolders,
        recentFolders,
        deleteInventoryFolders,
        refreshFolders,
      }}
    >
      {children}
    </Context.Provider>
  );
};

const useInventoryFolders = () => {
  const context = useContext(Context);
  if (!context)
    throw new Error("useInventoryFolders must be used within a Provider");
  return context;
};

export { ProviderInventoryFolders, useInventoryFolders };
