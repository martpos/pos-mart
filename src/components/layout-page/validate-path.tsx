'use client';

import { usePathname } from 'next/navigation';

export function ValidatePath({
  children,
  lang,
  invalid,
}: {
  children: React.ReactNode;
  invalid: React.ReactNode;
  lang: string;
}) {
  const path = usePathname();
  return path !== `/${lang}/check_in` && path !== `/${lang}/authenticate` && path !== `/${lang}` ? children : invalid;
}
