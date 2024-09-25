import { InventoryFoldersContext } from '@/contexts';
import { useContext } from 'react';

export const useInventoryFolders = () => {
  const context = useContext(InventoryFoldersContext);
  if (!context) throw new Error('useInventoryFolders must be used within an InventoryFoldersProvider');
  return context;
};
