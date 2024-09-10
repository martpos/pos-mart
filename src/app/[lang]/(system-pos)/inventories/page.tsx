import { Metadata } from 'next';
import { CreateInventoryButton, ListInventories, RefreshButton, SearchInput } from './_components';

export const metadata: Metadata = {
  title: 'Inventories',
};

export default function PageInventories() {
  return (
    <div className="flex flex-col pb-7 gap-7 w-full h-full">
      <header className="border-b dark:bg-card bg-background py-10">
        <div className="container mx-auto px-4 md:px-24">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 sm:gap-10">
            <div className="flex flex-col gap-4 flex-grow w-full sm:w-auto">
              <h1 className="text-3xl font-semibold tracking-tight">Inventories</h1>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <CreateInventoryButton />
            </div>
          </div>
        </div>
      </header>
      <div className="container flex flex-col gap-7 mx-auto px-4 md:px-24">
        <div className="flex gap-3">
          <RefreshButton />
          <SearchInput />
        </div>
        <ListInventories />
      </div>
    </div>
  );
}
