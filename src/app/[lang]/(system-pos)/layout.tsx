import { NavigationTabs } from '@/components';
import { HeaderAccount } from '@/components/header-account';
import { ValidatePath } from '@/components/validate-path';

export default function LayoutSystemPOS({ children }: { children: React.ReactNode }) {
  const tabs = [
    { name: 'POS', href: '/pos' },
    { name: 'Dashboard', href: '/dashboard' },
    { name: 'Inventories', href: '/inventory' },
    { name: 'Cash Registers', href: '/box' },
  ];

  return (
    <div className="flex flex-col items-center h-screen overflow-hidden w-full">
      <HeaderAccount />
      <ValidatePath routes={['/box', '/dashboard', '/pos', '/inventory']} invalid={children}>
        <NavigationTabs tabs={tabs}>{children}</NavigationTabs>;
      </ValidatePath>
    </div>
  );
}
