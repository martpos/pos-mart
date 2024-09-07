'use client';

import { useDictionary } from '@/contexts';
import { usePathname } from 'next/navigation';

interface ValidatePathProps {
  children: React.ReactNode;
  invalid?: React.ReactNode | null;
  routes: string[];
}

export function ValidatePath({ children, invalid = null, routes }: ValidatePathProps) {
  const { lang } = useDictionary();
  const path = usePathname();

  const isValidPath = !routes.some((route) => path === `/${lang}${route}`);

  return !isValidPath ? children : invalid;
}
