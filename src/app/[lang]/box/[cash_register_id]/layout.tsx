import { ACashRegisterProvider } from '@/contexts/cash-registers/a-cash-register';
import { ReactNode } from 'react';

export default function LayoutBox({ children }: { children: ReactNode }) {
  return <ACashRegisterProvider>{children}</ACashRegisterProvider>;
}
