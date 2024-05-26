/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { cn, folder, returnFolder } from '@/models';
import { getAFolderService } from '@/services/pos/folder/folder.service';
import { createContext, useEffect, useState } from 'react';
import { useReadLocalStorage } from 'usehooks-ts';

interface FolderContextValues {
  folder: folder | undefined | null;
  folderData: returnFolder | undefined | null;
  refreshFolder: () => void;
  fetchAFolder: () => Promise<void>;
}

export const FolderContext = createContext<FolderContextValues | null>(null);

export const FolderProvider = ({ children }: cn) => {
  const [folder, setFolder] = useState<folder | undefined | null>(undefined);
  const [folderData, setFolderData] = useState<returnFolder | undefined | null>(undefined);
  const [refresh, setRefresh] = useState(false);
  const folderId = useReadLocalStorage<string | null>('openFolderId');

  const refreshFolder = () => {
    setRefresh(!refresh);
  };

  const fetchAFolder = async () => {
    if (!folderId) return;
    const data = await getAFolderService(folderId);
    setFolder(data.folder);
    setFolderData(data);
  };

  const resetAndFetchFolder = async () => {
    setFolderData(undefined);
    setFolder(undefined);
    if (!folderId) return;
    const data = await getAFolderService(folderId);
    setFolder(data.folder);
    setFolderData(data);
  };

  useEffect(() => {
    if (folderId === null) {
      setFolderData(null);
      setFolder(null);
      return;
    }
    resetAndFetchFolder();
  }, [refresh, folderId]);

  return (
    <FolderContext.Provider
      value={{
        folder,
        folderData,
        refreshFolder,
        fetchAFolder,
      }}
    >
      {children}
    </FolderContext.Provider>
  );
};
