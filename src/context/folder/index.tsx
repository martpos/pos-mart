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
  searchFolderQ,
} from "@/endpoint/pos/folder";
import { useSession } from "next-auth/react";
import { useToast } from "@/components/ui/use-toast";
import { toast as toast_sonner } from "sonner";
import { useParams, useRouter } from "next/navigation";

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
  const { push } = useRouter();
  const { inventory_id }: any = useParams();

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

  interface TypeSearchInventoryFolders {
    inventory_id: string;
    create_by: string;
    paginate?: {
      page?: number | string | undefined | null;
    };
  }

  const SearchInventoryFolders = async ({
    create_by,
    inventory_id,
    paginate,
  }: TypeSearchInventoryFolders) => {
    const res = await searchInventoryFolders({
      create_by,
      inventory_id,
      paginate: {
        page: paginate?.page,
      },
    });
    return res.data;
  };

  const CreateFolder = async (data: TypeCreateFolder) => {
    if (creatingFolder) return;
    setCreatingFolder(true);
    const res = await createFolder({
      ...data,
      create_by: session?.user?._id ?? session?.user?.id,
    });
    if (res.data) {
      toast_sonner.success("successfully created folder", {
        description: "You have successfully created a folder, look at it!",
        action: {
          label: "See",
          onClick: () => {
            push(`/inventories/${inventory_id}/${res.data.uuid}`);
          },
        },
        cancel: {
          label: "later",
        },
        duration: 5000,
      });
    }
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

  const SearchFolderQ = async (inventory_id: string, query: string) => {
    const res = await searchFolderQ(
      session?.user?._id ?? session?.user?.id,
      inventory_id,
      query
    );
    return res.data;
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
        SearchFolderQ,
      }}
    >
      {children}
    </folderContext.Provider>
  );
};

export { folderContext, FolderProvider };
