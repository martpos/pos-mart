import { HeaderAccount } from '@/components/header-account';
import { Slash } from 'lucide-react';
import { ProviderCashRegister } from './_components';

export default function LayoutPosSystem({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col h-[100dvh] overflow-hidden w-full">
      <HeaderAccount
        button_manage_system
        className="border-b bg-accent h-[64px] pb-2 dark:border-muted/80"
      >
        <div className="flex items-center gap-1">
          <Slash className="w-4 h-4 text-muted-foreground/50 -rotate-12" />
          <span>POS</span>
        </div>
      </HeaderAccount>
      <div className="w-full h-full">
        <ProviderCashRegister>{children}</ProviderCashRegister>
      </div>
    </div>
  );
}
