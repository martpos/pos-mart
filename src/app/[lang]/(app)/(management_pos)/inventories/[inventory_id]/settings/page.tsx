import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { CardEditInventory } from './_components';

export default function PageSettingsInventory() {
  return (
    <div className="space-y-5">
      <CardEditInventory />
      <Card>
        <CardHeader>
          <CardTitle className="text-lg leading-5 line-clamp-2">Delete Inventory</CardTitle>
          <CardDescription>
            This action is irreversible, continue with caution. If you delete the inventory, the
            folders, products and assignments are permanently deleted.
          </CardDescription>
        </CardHeader>
        <CardFooter className="flex justify-between">
          <Button variant="destructive">Delete</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
