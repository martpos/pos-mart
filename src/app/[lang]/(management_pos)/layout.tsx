import { NavigationTabs } from '@/components';
import { HeaderAccount } from '@/components/header-account';
import { ValidatePath } from '@/components/validate-path';
import { DEFAULT_TAPS } from '@/data';

export default function LayoutManagementPOS({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen w-full">
      <HeaderAccount />
      <ValidatePath
        routes={['/box', '/dashboard', '/pos', '/inventories', '/inventory', 'cahs_registers']}
        invalid={children}
      >
        <NavigationTabs tabs={DEFAULT_TAPS}>{children}</NavigationTabs>
      </ValidatePath>
    </div>
  );
}
