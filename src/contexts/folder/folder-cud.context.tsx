"use client";

import { UpdateFolder } from "@/models";
import {
  createFolderService,
  deleteFolderService,
  updateFolderService,
} from "@/services";
import { ReactNode, createContext, useContext, useState } from "react";
import { toast } from "sonner";
import { useFolder } from "./get-a-folder.context";
import { useInventoryFolders } from "./get-inventory-folders.context";

interface ValuesContext {
  updateFolder(data: UpdateFolder): void;
  createFolder(name: string, inventory_id: string, description?: string): void;
  deleteFolder(folder_id: string, callback?: () => void): void;
}

const Context = createContext<ValuesContext | null>(null);

const Provider = ({ children }: { children: ReactNode }) => {
  const [isCreatingFolder, setIsCreatingFolder] = useState(false);
  const [isUpdatingFolder, setIsUpdatingFolder] = useState(false);
  const [isDeletingFolder, setIsDeletingFolder] = useState(false);
  const { refreshFolders } = useInventoryFolders();
  const { getFolder } = useFolder();

  function updateFolder(data: UpdateFolder) {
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
  }

  function createFolder(
    name: string,
    inventory_id: string,
    description?: string
  ) {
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
  }

  function deleteFolder(folder_id: string, callback?: () => void) {
    if (isDeletingFolder) {
      toast.info("Please wait for deletion to complete");
      return;
    }
    setIsDeletingFolder(true);
    toast.promise(deleteFolderService(folder_id), {
      loading: "Deleting Folder, please wait",
      success(data) {
        setIsDeletingFolder(false);
        refreshFolders();
        if (callback) {
          callback();
        }
        return data.message;
      },
      error() {
        setIsDeletingFolder(false);
        return "Error deleting folder";
      },
    });
  }

  return (
    <Context.Provider value={{ createFolder, updateFolder, deleteFolder }}>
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
