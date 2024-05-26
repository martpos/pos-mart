/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { useParams } from 'next/navigation';
import { ReactNode, createContext, useEffect } from 'react';
import { useLocalStorage } from 'usehooks-ts';

interface FolderContextValues {
  isFolderOpen: boolean | undefined;
  openFolderId: string | null | undefined;
  openFolder: (id: string) => void;
  closeFolder: () => void;
}

export const OpenFolderContext = createContext<FolderContextValues | null>(null);

export const OpenFolderProvider = ({ children }: { children: ReactNode }) => {
  const [isFolderOpen, setIsFolderOpen] = useLocalStorage<boolean>('isFolderOpen', false);
  const [openFolderId, setOpenFolderId] = useLocalStorage<string | null>('openFolderId', null);
  const [currentInventoryId, setCurrentInventoryId] = useLocalStorage<string | null>('currentInventoryId', null);
  const { inventory_id: inventoryIdFromParams }: { inventory_id: string } = useParams();

  const openFolder = (id: string) => setOpenFolderId(id);
  const closeFolder = () => setOpenFolderId(null);

  useEffect(() => {
    setCurrentInventoryId(inventoryIdFromParams);
    if (currentInventoryId !== inventoryIdFromParams) {
      closeFolder();
    }
  }, [inventoryIdFromParams]);

  useEffect(() => {
    setIsFolderOpen(openFolderId !== null);
  }, [openFolderId]);

  return (
    <OpenFolderContext.Provider
      value={{
        openFolder,
        closeFolder,
        isFolderOpen,
        openFolderId,
      }}
    >
      {children}
    </OpenFolderContext.Provider>
  );
};
