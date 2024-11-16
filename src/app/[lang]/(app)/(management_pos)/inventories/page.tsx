import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { Metadata } from 'next';
import { ButtonCreateInventory, ListInventories } from './_components';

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
        <ButtonCreateInventory />
      </header>
      <div className="space-y-5">
        <div className="relative">
          <Search className="absolute w-5 h-5 left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <Input type="text" placeholder="Search..." className="pl-10" />
        </div>
        <ListInventories />
      </div>
    </div>
  );
}
