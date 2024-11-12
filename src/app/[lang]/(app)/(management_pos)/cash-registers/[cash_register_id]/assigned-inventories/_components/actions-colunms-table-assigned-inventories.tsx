import { Button } from '@/components/ui/button';
import { MoreHorizontal } from 'lucide-react';
import { InventoryAssigned } from './columns-table-assigned-inventories';

export function ActionsColumnsTableAssignedInventories({}: { data: InventoryAssigned }) {
  return (
    <Button size="icon" variant="ghost" className="w-8 h-8">
      <MoreHorizontal className="w-4 h-4" />
    </Button>
  );
}
