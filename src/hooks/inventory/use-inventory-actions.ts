import { InventoryActionsContext } from '@/contexts';
import { useContext } from 'react';

export const useInventoryActions = () => {
  const context = useContext(InventoryActionsContext);
  if (!context) throw new Error('useInventoryActions must be used within a InventoryActionsProvider');
  return context;
};
