import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Search } from 'lucide-react';
import { Metadata } from 'next';
import { CardInventory } from './_components';
import { DATA_INVENTORY_MOCK } from './_data/inventories-mock';

export const metadata: Metadata = {
  title: 'Inventories',
};

export default function PageInventory() {
  return (
    <div>
      <header className="flex max-sm:flex-col gap-5 justify-between w-full py-8">
        <div>
          <h1>Inventories</h1>
          <p>Manage your products</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="max-sm:w-full">Create Inventory</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create Inventory</DialogTitle>
              <DialogDescription>Create an inventory to manage your products</DialogDescription>
            </DialogHeader>
            <form>
              <div className="grid gap-4 py-4">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" placeholder="Name inventory" className="col-span-3" />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Input
                    id="description"
                    placeholder="Description inventory"
                    className="col-span-3"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="button">Create</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </header>
      <div className="space-y-5">
        <div className="relative">
          <Search className="absolute w-5 h-5 left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <Input type="text" placeholder="Search..." className="pl-10" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DATA_INVENTORY_MOCK.map((inventory) => (
            <CardInventory key={inventory.mmid} inventory={inventory} />
          ))}
        </div>
      </div>
    </div>
  );
}
