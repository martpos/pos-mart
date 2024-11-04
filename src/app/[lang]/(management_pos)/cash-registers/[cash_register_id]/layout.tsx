import { NavigationTabs } from '@/components';
import { DEFAULT_TAPS } from '@/data';
import { CashRegisterInitialStore, Header, SidebarSection } from './_components';

interface Props {
  params: { lang: string; cash_register_id: string };
  children: React.ReactNode;
}

export default function LayoutCashRegisterID({
  params: { lang, cash_register_id },
  children,
}: Props) {
  return (
    <NavigationTabs tabs={DEFAULT_TAPS}>
      <CashRegisterInitialStore>
        <Header />
        <SidebarSection cash_register_id={cash_register_id} lang={lang}>
          {children}
        </SidebarSection>
      </CashRegisterInitialStore>
    </NavigationTabs>
  );
}
