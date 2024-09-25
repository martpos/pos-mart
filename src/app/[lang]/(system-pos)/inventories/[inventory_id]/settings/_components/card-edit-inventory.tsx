import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FormEditInventory } from './form-edit-inventory';
import { getInventory } from '../../_utils/get-inventory';
import { Skeleton } from '@/components';

export async function CardEditInventory({ inventory_id }: { inventory_id: string }) {
  const dataInventory = await getInventory(inventory_id);
  const inventory = dataInventory.inventory;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Edit Inventory</CardTitle>
        <CardDescription>Edit your basic inventory information</CardDescription>
      </CardHeader>
      <CardContent>
        <FormEditInventory inventory_id={inventory_id} name={inventory?.name} description={inventory?.description} />
      </CardContent>
    </Card>
  );
}

export function CardEditInventorySkeleton() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <Skeleton className="h-6 w-3/4" />
        </CardTitle>
        <CardDescription>
          <Skeleton className="h-4 w-1/2" />
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="space-y-2">
            <Skeleton className="h-4 w-1/4" />
            <Skeleton className="h-10 w-full" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-4 w-1/4" />
            <Skeleton className="h-20 w-full" />
          </div>
          <Skeleton className="h-10 w-1/4" />
        </div>
      </CardContent>
    </Card>
  );
}
