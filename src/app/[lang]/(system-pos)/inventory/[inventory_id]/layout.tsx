import { ProvidersInventoryID } from './components';
import { NavigationTabs } from '@/components';

export default function LayoutCashRegister({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { inventory_id: string };
}) {
  const tabs = [
    { name: 'Inventories', href: `/inventory` },
    { name: 'Inventory', href: `/inventory/${params.inventory_id}` },
    { name: 'Folders', href: `/inventory/${params.inventory_id}?hola=` },
    { name: 'Products', href: `/inventory/${params.inventory_id}?hola=` },
    { name: 'Settings', href: `/inventory/${params.inventory_id}/settings` },
  ];

  return (
    <NavigationTabs tabs={tabs}>
      <ProvidersInventoryID>{children}</ProvidersInventoryID>
    </NavigationTabs>
  );
}
