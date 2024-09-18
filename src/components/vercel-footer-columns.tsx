'use client';

import Link from 'next/link';
import { LogoMart, MARTPOS } from './logo-mart';

export function FooterPage() {
  return (
    <footer className="border-t dark:border-muted/50 border-muted bg-card">
      <div className="mx-auto max-w-[820px] overflow-hidden px-6 py-5">
        <div className="flex mb-6">
          <Link href="#" className="flex items-center space-x-2">
            <LogoMart size={30} />
            <MARTPOS size={18} />
          </Link>
        </div>
        <nav className="-mb-6 columns-2 sm:flex sm:justify-center sm:space-x-12" aria-label="Footer">
          <div className="pb-2">
            <Link href="#" className="text-sm leading-6 text-muted-foreground hover:text-current">
              Home
            </Link>
          </div>
          <div className="pb-2">
            <Link href="#" className="text-sm leading-6 text-muted-foreground hover:text-current">
              Docs
            </Link>
          </div>
          <div className="pb-2">
            <Link href="#" className="text-sm leading-6 text-muted-foreground hover:text-current">
              Templates
            </Link>
          </div>
          <div className="pb-2">
            <Link href="#" className="text-sm leading-6 text-muted-foreground hover:text-current">
              Integrations
            </Link>
          </div>
          <div className="pb-2">
            <Link href="#" className="text-sm leading-6 text-muted-foreground hover:text-current">
              Customers
            </Link>
          </div>
          <div className="pb-2">
            <Link href="#" className="text-sm leading-6 text-muted-foreground hover:text-current">
              Enterprise
            </Link>
          </div>
          <div className="pb-2">
            <Link href="#" className="text-sm leading-6 text-muted-foreground hover:text-foreground/80">
              Pricing
            </Link>
          </div>
          <div className="pb-2">
            <Link href="#" className="text-sm leading-6 text-muted-foreground hover:text-foreground/80">
              Contact
            </Link>
          </div>
        </nav>
        <p className="mt-10 text-center text-xs leading-5 text-muted-foreground">
          &copy; 2024 Mart, Inc. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
