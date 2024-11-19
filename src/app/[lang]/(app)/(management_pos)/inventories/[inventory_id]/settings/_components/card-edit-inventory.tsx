'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useInventoryStore } from '@/store';
import { SkeletonCardEditInventory } from './skeletons';

export function CardEditInventory() {
  const { inventory, isLoadingInventory } = useInventoryStore();

  return isLoadingInventory ? (
    <SkeletonCardEditInventory />
  ) : (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg leading-5 line-clamp-2">Edit Inventory</CardTitle>
        <CardDescription>Edit your basic inventory information.</CardDescription>
      </CardHeader>
      <CardContent>
        <form>
          <div className="grid w-full items-center gap-4">
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="name">Name</Label>
              <Input
                defaultValue={inventory?.name || 'Inventory'}
                id="name"
                placeholder="Name inventory"
              />
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="description">Description</Label>
              <Input
                defaultValue={inventory?.description || 'No Description'}
                id="description"
                placeholder="Description inventory"
              />
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button>Save changes</Button>
      </CardFooter>
    </Card>
  );
}
