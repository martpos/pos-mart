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
  return path !== `/${lang}/auth/login` &&
    path !== `/${lang}/auth/register` &&
    path !== `/${lang}/check_in` &&
    path !== `/${lang}/authenticate`
    ? children
    : invalid;
}
