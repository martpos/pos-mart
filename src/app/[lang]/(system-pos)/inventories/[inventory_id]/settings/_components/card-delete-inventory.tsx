import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ButtonDeleteInventory } from './button-delete-inventory';
export async function CardDeleteInventory({ inventory_id }: { inventory_id: string }) {
  return (
    <Card className="border-red-500/50 dark:border-red-600/50 dark:bg-red-500/10 bg-red-500/10">
      <CardHeader>
        <CardTitle className="text-red-500">Delete Inventory</CardTitle>
        <CardDescription>
          This action is irreversible, continue with caution. If you delete the inventory, the folders, products and
          assignments are permanently deleted.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ButtonDeleteInventory inventory_id={inventory_id} />
      </CardContent>
    </Card>
  );
}
