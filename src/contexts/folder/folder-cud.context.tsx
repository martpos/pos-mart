"use client";

import {
  createFolderService,
  updateFolderService,
} from "@/services/pos/folder/folder.service";
import { ReactNode, createContext, useContext, useState } from "react";
import { toast } from "sonner";
import { useInventoryFolders } from "./get-inventory-folders.context";
import { UpdateFolder } from "@/models";
import { useFolder } from "./get-a-folder.context";

interface ValuesContext {
  createFolder: (
    name: string,
    inventory_id: string,
    description?: string
  ) => Promise<void>;
  updateFolder: (data: UpdateFolder) => Promise<void>;
}

const Context = createContext<ValuesContext | null>(null);

const Provider = ({ children }: { children: ReactNode }) => {
  const [isCreatingFolder, setIsCreatingFolder] = useState(false);
  const [isUpdatingFolder, setIsUpdatingFolder] = useState(false);
  const { refreshFolders } = useInventoryFolders();
  const { getFolder } = useFolder();

  const updateFolder = async (data: UpdateFolder) => {
    if (isUpdatingFolder) {
      toast.info("Please wait while the folder is updating.");
      return;
    }
    setIsUpdatingFolder(true);
    const { name, description, folder_id, inventory_id } = data;
    const dataFolder = {
      description: description || null,
      inventory_id,
      name,
      folder_id,
    };
    toast.promise(updateFolderService(dataFolder), {
      loading: "Updating Folder",
      success({ message }) {
        setIsUpdatingFolder(false);
        refreshFolders();
        getFolder();
        return message;
      },
      error({ message }) {
        setIsUpdatingFolder(false);
        return message;
      },
      closeButton: true,
    });
  };

  const createFolder = async (
    name: string,
    inventory_id: string,
    description?: string
  ) => {
    if (isCreatingFolder) {
      toast.info("Please wait while the folder is created.");
      return;
    }
    setIsCreatingFolder(true);
    const dataCreateFolder = {
      description: description || null,
      inventory_id,
      name,
    };
    toast.promise(createFolderService(dataCreateFolder), {
      loading: "Creating Folder",
      success({ message }) {
        setIsCreatingFolder(false);
        refreshFolders();
        return message;
      },
      error({ message }) {
        setIsCreatingFolder(false);
        return message;
      },
      closeButton: true,
    });
  };

  return (
    <Context.Provider value={{ createFolder, updateFolder }}>
      {children}
    </Context.Provider>
  );
};

const useValues = () => {
  const context = useContext(Context);
  if (!context) throw new Error("useValues must be used within a Provider");
  return context;
};

export { Provider as ProviderFolderCUD, useValues as useFolderCUD };
