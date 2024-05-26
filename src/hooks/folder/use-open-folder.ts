import { useContext } from 'react';
import { OpenFolderContext } from '@/contexts';

export const useOpenFolder = () => {
  const context = useContext(OpenFolderContext);
  if (!context) throw new Error('useOpenFolder must be used within a FolderProvider');
  return context;
};
