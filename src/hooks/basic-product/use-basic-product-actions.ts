import { BasicProductActionsContext } from '@/contexts';
import { useContext } from 'react';

export const useBasicProductActions = () => {
  const context = useContext(BasicProductActionsContext);
  if (!context) throw new Error('useBasicProductActions must be used within a BasicProductActionsProvider');
  return context;
};
