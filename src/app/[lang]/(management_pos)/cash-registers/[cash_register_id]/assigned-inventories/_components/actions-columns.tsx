import { Trash } from 'lucide-react';
import { InventoryAssigned } from './columns';
import { Button } from '@/components';

export function ActionsColumns({}: { data: InventoryAssigned }) {
  return (
    <Button size="icon" variant="ghost">
      <Trash className="w-4 h-4" />
    </Button>
  );
}
