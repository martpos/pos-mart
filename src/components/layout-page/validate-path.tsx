'use client';

import { useDictionary } from '@/contexts';
import { usePathname } from 'next/navigation';

export function ValidatePath({ children, invalid }: { children: React.ReactNode; invalid: React.ReactNode }) {
  const { lang } = useDictionary();
  const path = usePathname();
  return path !== `/${lang}/check_in` && path !== `/${lang}/authenticate` && path !== `/${lang}` ? children : invalid;
}
