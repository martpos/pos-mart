/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { cn, docsFolder, folder, returnFolders } from "@/models";
import { getInventoryFoldersService } from "@/services/pos/folder";
import { useParams } from "next/navigation";
import {
  createFolderService,
  deleteInventoryFolderService,
} from "@/services/pos/folder/folder.service";
import { toast } from "sonner";

interface ValuesInventoryFolders {
  folders: folder[] | undefined;
  recentFolders: folder[] | undefined;
  dataFolders: returnFolders | undefined;
  deleteInventoryFolders: () => Promise<void>;
  createFolderInInventory: (
    name: string,
    description?: string
  ) => Promise<void>;
}

const Context = createContext<ValuesInventoryFolders | null>(null);

const InventoryFoldersProvider = ({ children }: cn) => {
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

  const createFolderInInventory = async (
    name: string,
    description?: string
  ) => {
    const data = await createFolderService({
      description: description ?? "",
      inventory_id,
      name,
    });

    if (data.code === 400) {
      toast.success(data.message);
      return;
    }
    if (data.code === 201) {
      toast.success(data.message);
      refreshFolders();
      return;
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
        createFolderInInventory,
        deleteInventoryFolders,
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

export { InventoryFoldersProvider, useInventoryFolders };
