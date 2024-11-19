import { Metadata } from 'next';
import { ButtonCreateInventory } from './_components';
import { ExplorerInventory } from './_components/explorer-inventory';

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
      <ExplorerInventory />
    </div>
  );
}
