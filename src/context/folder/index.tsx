"use client";

import { children } from "@/types";
import { createContext, useState } from "react";
import {
  searchAllFolder,
  searchInventoryFolders,
  createFolder,
  editFolder,
  searchAFolder,
  deleteFolder,
  deleteInventoryFolder,
} from "@/endpoint/pos/folder";
import { useSession } from "next-auth/react";
import { useToast } from "@/components/ui/use-toast";
import { toast as toast_sonner } from "sonner";

const folderContext = createContext({});

interface TypeCreateFolder {
  name: string;
  description: string;
  inventory_id: string;
}
interface TypeEditFolder {
  name: string;
  description: string;
  folder_uuid: string;
}

const FolderProvider = ({ children }: children) => {
  const { data: session }: any = useSession();
  const { toast } = useToast();
  const [creatingFolder, setCreatingFolder] = useState(false);
  const [updatingFolder, setUpdatingFolder] = useState(false);

  const allFolders = async () => {
    const res = await searchAllFolder(session?.user?._id ?? session?.user?.id);
    return res;
  };

  const SearchAFolder = async (folder_uuid: string) => {
    const res = await searchAFolder({
      create_by: session?.user?._id ?? session?.user?.id,
      folder_uuid,
    });
    return res;
  };

  const SearchInventoryFolders = async (
    inventory_id: string,
    create_by: string
  ) => {
    const res = await searchInventoryFolders({
      create_by,
      inventory_id,
    });
    return {
      folders: res.data.docs,
      data: res.data,
    };
  };

  const CreateFolder = async (data: TypeCreateFolder) => {
    if (creatingFolder) return;
    setCreatingFolder(true);
    const res = await createFolder({
      ...data,
      create_by: session?.user?._id ?? session?.user?.id,
    });
    setCreatingFolder(false);
    return res;
  };

  const EditFolder = async (data: TypeEditFolder) => {
    if (updatingFolder) return;
    setUpdatingFolder(true);
    const res = await editFolder(data);
    setUpdatingFolder(false);
    toast({ title: "Successfully updated folder" });
    return res;
  };

  const DeleteFolder = async ({ folder_uuid }: { folder_uuid: string }) => {
    toast_sonner.promise(deleteFolder(folder_uuid), {
      loading: "Deleted folder",
      success: "Folder deleted successfully",
      action: {
        label: "Undo",
        onClick: () => {},
      },
    });
  };

  const DeleteInventoryFolder = async (inventory_id: string) => {
    toast_sonner.promise(
      deleteInventoryFolder({
        inventory_id,
        create_by: session?.user?._id ?? session?.user?.id,
      }),
      {
        loading: "Deleted all folders",
        success: (res) => {
          return `${res.data.deletedCount} folders were removed`;
        },
        action: {
          label: "Undo",
          onClick: () => {},
        },
      }
    );
  };

  return (
    <folderContext.Provider
      value={{
        SearchInventoryFolders,
        allFolders,
        CreateFolder,
        EditFolder,
        SearchAFolder,
        creatingFolder,
        updatingFolder,
        DeleteFolder,
        DeleteInventoryFolder,
      }}
    >
      {children}
    </folderContext.Provider>
  );
};

export { folderContext, FolderProvider };
