'use client';

import { useFolder, useInventoryFolders } from '@/hooks';
import { UpdateFolder } from '@/models';
import { createFolderService, deleteFolderService, updateFolderService } from '@/services';
import { ReactNode, createContext, useState } from 'react';
import { toast } from 'sonner';

interface FolderActionsContextValues {
  updateFolder(data: UpdateFolder): void;
  createFolder(name: string, inventoryId: string, description?: string): Promise<void>;
  deleteFolder(folderId: string, callback?: () => void): void;
}

export const FolderActionsContext = createContext<FolderActionsContextValues | null>(null);

export const FolderActionsProvider = ({ children }: { children: ReactNode }) => {
  const [isCreatingFolder, setIsCreatingFolder] = useState(false);
  const [isUpdatingFolder, setIsUpdatingFolder] = useState(false);
  const [isDeletingFolder, setIsDeletingFolder] = useState(false);
  const { refreshFolders } = useInventoryFolders();
  const { fetchAFolder } = useFolder();

  function updateFolder(data: UpdateFolder) {
    if (isUpdatingFolder) {
      toast.info('Please wait while the folder is being updated.');
      return;
    }
    setIsUpdatingFolder(true);
    const { name, description, folder_id, inventory_id } = data;
    const folderData = {
      description: description || null,
      inventory_id,
      name,
      folder_id,
    };
    toast.promise(updateFolderService(folderData), {
      loading: 'Updating Folder...',
      success({ message }) {
        setIsUpdatingFolder(false);
        refreshFolders();
        fetchAFolder();
        return message;
      },
      error({ message }) {
        setIsUpdatingFolder(false);
        return message;
      },
      closeButton: true,
    });
  }

  async function createFolder(name: string, inventoryId: string, description?: string) {
    if (isCreatingFolder) {
      toast.info('Please wait while the folder is being created.');
      return;
    }
    setIsCreatingFolder(true);
    const newFolderData = {
      description: description || null,
      inventory_id: inventoryId,
      name,
    };
    toast.promise(createFolderService(newFolderData), {
      loading: 'Creating Folder...',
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

  function deleteFolder(folderId: string, callback?: () => void) {
    if (isDeletingFolder) {
      toast.info('Please wait while the folder is being deleted.');
      return;
    }
    setIsDeletingFolder(true);
    toast.promise(deleteFolderService(folderId), {
      loading: 'Deleting Folder...',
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
        return 'Error deleting folder';
      },
    });
  }

  return (
    <FolderActionsContext.Provider value={{ createFolder, updateFolder, deleteFolder }}>
      {children}
    </FolderActionsContext.Provider>
  );
};
