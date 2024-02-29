/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useContext, useEffect, useState } from "react";
import { folderContext } from "@/context/folder";
import { useParams, useSearchParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { TypeFetchFolders, TypeFolder } from "@/types/folder";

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

interface TypeSearchInventoryFolders {
  inventory_id: string;
  paginate?: {
    page?: number | string | undefined | null;
  };
}

interface Values {
  GetFolders: () => Promise<any>;
  GetAFolder: (folder_id: string) => Promise<any>;
  GetInventoryFolders: (data: TypeSearchInventoryFolders) => Promise<any>;
  SearchInventoryFolders: (inventory_id: string, query: string) => Promise<any>;
  SearchFolders: (query: string) => Promise<any>;
  CreateFolder: (data: TypeCreateFolder) => Promise<any>;
  UpdateFolder: (data: TypeEditFolder) => Promise<any>;
  DeleteFolder: ({ folder_uuid }: { folder_uuid: string }) => Promise<any>;
  DeleteInventoryFolder: (inventory_id: string) => Promise<any>;
  creatingFolder: boolean;
  updatingFolder: boolean;
}

export const useFolder = () => {
  const context = useContext(folderContext) as Values;
  if (!context)
    throw new Error("useFolder must be used within a folderContext");
  return context;
};

export const useGetAFolder = () => {
  const [folder, setFolder] = useState<TypeFolder>();
  const { data: session }: any = useSession();
  const { GetAFolder } = useFolder();
  const params: any = useParams();
  const [refresh, setRefresh] = useState(false);

  const refreshFolder = () => {
    setRefresh(!refresh);
  };

  useEffect(() => {
    async function fetchFolder() {
      const folder = await GetAFolder(params.folder_id);
      setFolder(folder.data);
    }
    if (session?.user !== undefined) {
      fetchFolder();
    }
  }, [session?.user?._id, session?.user?.id, refresh]);

  return {
    folder,
    refreshFolder,
  };
};

export const useGetFoldersInventory = () => {
  const [dataFolders, setDataFolders] = useState<
    TypeFetchFolders | undefined
  >();
  const [folders, seFolders] = useState<TypeFolder[] | undefined>([]);
  const [loadingFolders, setLoadingFolders] = useState(false);
  const [refresh, setRefresh] = useState(false);

  const { GetInventoryFolders } = useFolder();
  const { inventory_id }: any = useParams();
  const { data: session }: any = useSession();

  const SearchParams = useSearchParams();
  const folder_page = SearchParams.get("folder_page");

  const refreshFolders = () => {
    setRefresh(!refresh);
  };

  useEffect(() => {
    setDataFolders(undefined);
    seFolders(undefined);
  }, [refresh, folder_page]);

  useEffect(() => {
    async function fetchFolders() {
      setLoadingFolders(true);
      const res = await GetInventoryFolders({
        inventory_id: inventory_id,
        paginate: {
          page: folder_page,
        },
      });
      setDataFolders(res);
      seFolders(res.docs);
      setLoadingFolders(false);
    }

    if (session?.user !== undefined) {
      fetchFolders();
    }
  }, [session?.user?._id, session?.user?.id, refresh, folder_page]);
  return {
    dataFolders,
    folders,
    loadingFolders,
    refreshFolders,
  };
};

export const useGetFolders = () => {
  const [dataFolders, setDataFolders] = useState<
    TypeFetchFolders | undefined
  >();
  const [folders, seFolders] = useState<TypeFolder[] | undefined>([]);
  const [refresh, setRefresh] = useState(false);
  const { data: session }: any = useSession();
  const { GetFolders } = useFolder();

  const refreshAllFolders = () => {
    setRefresh(!refresh);
  };

  useEffect(() => {
    async function fetch() {
      const res = await GetFolders();
      seFolders(res.data.docs);
      setDataFolders(res.data);
    }
    if (session?.user !== undefined) {
      fetch();
    }
  }, [session?.user?._id, session?.user?.id, refresh]);

  return { folders, dataFolders, refreshAllFolders };
};
