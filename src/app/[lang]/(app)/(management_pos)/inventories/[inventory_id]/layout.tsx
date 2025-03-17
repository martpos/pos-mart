import { MiddlewareProviderInventory } from './_components';
import { Header } from './_components/header';

export default async function LayoutInventoryID({ children }: { children: React.ReactNode }) {
  return (
    <MiddlewareProviderInventory>
      <div>
        <Header />
        <section>{children}</section>
      </div>
    </MiddlewareProviderInventory>
  );
}
