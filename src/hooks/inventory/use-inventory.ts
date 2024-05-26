import { InventoryContext } from '@/contexts';
import { useContext } from 'react';

export const useInventory = () => {
  const context = useContext(InventoryContext);
  if (!context) throw new Error('useInventory must be used within a Provider');
  return context;
};
