/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { cn, folder, returnFolder } from "@/models";
import { getAFolderService } from "@/services/pos/folder/folder.service";
import { createContext, useContext, useEffect, useState } from "react";
import { useReadLocalStorage } from "usehooks-ts";

interface Values {
  folder: folder | undefined;
  dataFolder: returnFolder | undefined;
  refreshFolder: () => void;
  getFolder: () => Promise<void>;
}

const FolderContext = createContext({});

const ProviderAFolder = ({ children }: cn) => {
  const [folder, setfolder] = useState<folder | undefined | null>();
  const [dataFolder, setDataFolder] = useState<returnFolder | undefined | null>(
    undefined
  );
  const [refresh, setRefresh] = useState(false);
  const folder_id = useReadLocalStorage<string | null>("open-folder-id");

  const refreshFolder = () => {
    setRefresh(!refresh);
  };

  const getFolder = async () => {
    const data = await getAFolderService(folder_id as string);
    setfolder(data.folder);
    setDataFolder(data);
  };

  const getFolderReset = async () => {
    setDataFolder(undefined);
    setfolder(undefined);
    const data = await getAFolderService(folder_id as string);
    setfolder(data.folder);
    setDataFolder(data);
  };

  useEffect(() => {
    if (folder_id === null) {
      setDataFolder(null);
      setfolder(null);
      return;
    }
    getFolderReset();
  }, [refresh, folder_id]);

  return (
    <FolderContext.Provider
      value={{
        folder,
        dataFolder,
        refreshFolder,
        getFolder,
      }}
    >
      {children}
    </FolderContext.Provider>
  );
};

const useFolder = () => {
  const context = useContext(FolderContext) as Values;
  return context;
};

export { ProviderAFolder, useFolder };
