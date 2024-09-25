'use client';

import { createInventoryProps, editInventoryProps } from '@/models';
import { createInventoryService, deleteInventoryService, editInventoryService } from '@/services';
import { useParams, useRouter } from 'next/navigation';
import { ReactNode, createContext, useState } from 'react';
import { toast } from 'sonner';
import { useDictionary } from '../dict';

interface Values {
  editInventory: (inventory: editInventoryProps, callback?: () => void | undefined) => Promise<void>;
  createInventory: (data: createInventoryProps, callback?: () => void | undefined) => Promise<void>;
  deleteInventory: (inventory_id: string, href?: string, callback?: () => void | undefined) => Promise<void>;
}

export const InventoryActionsContext = createContext<Values | null>(null);

export const InventoryActionsProvider = ({ children }: { children: ReactNode }) => {
  const [isDeletingInventory, setIsDeletingInventory] = useState(false);
  const [isCreatingInventory, setIsCreatingInventory] = useState(false);
  const { inventory_id }: { inventory_id: string } = useParams();
  const { lang } = useDictionary();
  const { push } = useRouter();

  const editInventory = async (inventory: editInventoryProps, callback?: () => void | undefined) => {
    const data = await editInventoryService(inventory, inventory_id);
    if (data.code === 200) {
      toast.success(data.message);
      if (callback) {
        callback();
      }
    }
  };

  const createInventory = async (data: createInventoryProps, callback?: () => void | undefined) => {
    setIsCreatingInventory(true);
    if (isCreatingInventory) {
      toast.loading('Creating inventory', {
        duration: 500,
      });
    }
    const { code, message } = await createInventoryService(data);
    if (code === 400) {
      toast.error(message);
      setIsCreatingInventory(false);
      return;
    }
    if (code === 201) {
      toast.success(message);
      if (callback) {
        callback();
      }
      setIsCreatingInventory(false);
      return;
    }
  };

  const deleteInventory = async (inventory_id: string, href?: string, callback?: () => void | undefined) => {
    setIsDeletingInventory(true);
    if (isDeletingInventory) {
      toast.loading('Deleting inventory', {
        duration: 500,
      });
    }
    const data = await deleteInventoryService(inventory_id);
    toast.success(data.message, {
      cancel: {
        label: 'Close',
        onClick: () => null,
      },
    });
    setIsDeletingInventory(false);
    if (callback) {
      callback();
    }
    href && push(`/${lang}` + href);
  };

  return (
    <InventoryActionsContext.Provider
      value={{
        createInventory,
        editInventory,
        deleteInventory,
      }}
    >
      {children}
    </InventoryActionsContext.Provider>
  );
};
