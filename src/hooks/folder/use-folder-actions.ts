import { FolderActionsContext } from '@/contexts';
import { useContext } from 'react';

export const useFolderActions = () => {
  const context = useContext(FolderActionsContext);
  if (!context) throw new Error('useFolderActions must be used within a FolderActionsProvider');
  return context;
};
