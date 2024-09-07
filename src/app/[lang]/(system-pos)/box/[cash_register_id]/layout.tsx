import { NavigationTabs } from '@/components';

export default function LayoutCashRegister({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { cash_register_id: string };
}) {
  const tabs = [
    { name: 'Cash Registers', href: `/box` },
    { name: 'Box', href: `/box/${params.cash_register_id}` },
    { name: 'Assigned Inventories', href: `/box/${params.cash_register_id}?tap=assigned-inventories` },
    { name: 'Cash Closing', href: `/box/${params.cash_register_id}?tap=cash-closings` },
    { name: 'Invoices', href: `/box/${params.cash_register_id}?tap=invoices` },
    { name: 'Products Sold', href: `/box/${params.cash_register_id}?tap=products-sold` },
    { name: 'Configurations', href: `/box/${params.cash_register_id}?tap=configurations` },
  ];

  console.log(params);

  return <NavigationTabs tabs={tabs}>{children}</NavigationTabs>;
}
