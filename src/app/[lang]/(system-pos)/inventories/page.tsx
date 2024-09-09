import { Button, InputSearch } from '@/components';
import { Metadata } from 'next';
import { ListInventories } from './_components';

export const metadata: Metadata = {
  title: 'Inventories',
};

export default function PageInventories() {
  return (
    <div className="flex py-5 flex-col w-full">
      <header className="pt-5 pb-0">
        <div className="container mx-auto px-4 md:px-24">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 sm:gap-10">
            <div className="flex flex-col gap-4 flex-grow w-full sm:w-auto">
              <h1 className="text-3xl font-medium tracking-tight">Inventories</h1>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"></div>
          </div>
        </div>
      </header>
      <div className="container flex flex-col gap-6 mx-auto py-5 px-4 md:px-24">
        <div className="flex gap-5">
          <InputSearch placeholder="Search inventory" />
          <Button className="w-fit justify-center">Create Inventory</Button>
        </div>
        <ListInventories />
      </div>
    </div>
  );
}
