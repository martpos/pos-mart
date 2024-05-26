/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { cn, folder, returnFolders } from '@/models';
import { deleteInventoryFolderService, getInventoryFoldersService } from '@/services/pos/folder/folder.service';
import { useParams } from 'next/navigation';
import { createContext, useEffect, useState } from 'react';
import { toast } from 'sonner';

interface InventoryFoldersContextValues {
  folders: folder[] | undefined;
  recentFolders: folder[] | undefined;
  foldersData: returnFolders | undefined;
  deleteFolders: () => Promise<void>;
  refreshFolders: () => void;
}

export const InventoryFoldersContext = createContext<InventoryFoldersContextValues | null>(null);

export const InventoryFoldersProvider = ({ children }: cn) => {
  const [folders, setFolders] = useState<folder[] | undefined>();
  const [recentFolders, setRecentFolders] = useState<folder[] | undefined>();
  const [foldersData, setFoldersData] = useState<returnFolders | undefined>();
  const [refresh, setRefresh] = useState(false);
  const { inventory_id: inventoryId }: { inventory_id: string } = useParams();

  const refreshFolders = () => {
    setRefresh(!refresh);
  };

  const fetchFolders = async () => {
    const data = await getInventoryFoldersService(inventoryId);
    if (data?.code === 200) {
      setFolders(data?.folders.docs);
      setFoldersData(data);
    }
  };

  const fetchRecentFolders = async () => {
    const data = await getInventoryFoldersService(inventoryId, [{ name: 'limit', value: 1 }]);
    if (data?.code === 200) {
      setRecentFolders(data?.folders.recent);
    }
  };

  const deleteFolders = async () => {
    const data = await deleteInventoryFolderService(inventoryId);
    if (data?.code === 200) {
      toast.success(data.message);
      refreshFolders();
    }
  };

  useEffect(() => {
    fetchFolders();
    fetchRecentFolders();
  }, [refresh]);

  return (
    <InventoryFoldersContext.Provider
      value={{
        folders,
        foldersData,
        recentFolders,
        deleteFolders,
        refreshFolders,
      }}
    >
      {children}
    </InventoryFoldersContext.Provider>
  );
};
