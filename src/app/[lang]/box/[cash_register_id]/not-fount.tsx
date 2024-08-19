'use client';

import { useDictionary } from '@/contexts';
import Link from 'next/link';

export function NotFount() {
  const { lang } = useDictionary();

  return (
    <div className="flex w-full h-full flex-col items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-md text-center">
        <div className="mx-auto h-12 w-12 text-primary" />
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Cash register not found</h1>
        <p className="mt-4 text-muted-foreground">
          The register you are trying to access does not exist. This could be because the register has been deleted or
          the URL entered is incorrect.
        </p>
        <div className="mt-6">
          <Link
            href={`/${lang}/box?tap=boxes`}
            className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            prefetch={false}
          >
            View my cash registers
          </Link>
        </div>
      </div>
    </div>
  );
}
