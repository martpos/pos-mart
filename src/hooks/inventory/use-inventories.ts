import { InventoriesContext } from '@/contexts';
import { useContext } from 'react';

export const useInventories = () => {
  const context = useContext(InventoriesContext);
  if (!context) throw new Error('useInventories must be used within a Provider');
  return context;
};
