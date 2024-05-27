import { BasicProductsFolderContext } from '@/contexts';
import { useContext } from 'react';

export const useBasicProductsFolder = () => {
  const context = useContext(BasicProductsFolderContext);
  if (!context) {
    throw new Error('useBasicProducts must be used within a BasicProductsProvider');
  }
  return context;
};
