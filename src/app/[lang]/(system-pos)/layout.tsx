import { NavigationTabs } from '@/components';
import { HeaderAccount } from '@/components/header-account';
import { ValidatePath } from '@/components/validate-path';

export default function LayoutSystemPOS({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { inventory_id: string };
}) {
  const tabs = [
    { name: 'POS', href: '/pos' },
    { name: 'Dashboard', href: '/dashboard' },
    { name: 'Inventories', href: '/inventories' },
    { name: 'Cash Registers', href: '/box' },
    { name: 'My business', href: '/box' },
  ];

  return (
    <div className="min-h-screen w-full">
      <HeaderAccount />
      <ValidatePath
        routes={['/box', '/dashboard', '/pos', '/inventories', `/inventory/${params.inventory_id}`]}
        invalid={children}
      >
        <NavigationTabs tabs={tabs}>{children}</NavigationTabs>
      </ValidatePath>
    </div>
  );
}
