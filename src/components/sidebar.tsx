'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface LinkType {
  href: string;
  label: string;
  scroll_id?: string;
}

export function Sidebar({ links }: { links?: LinkType[] }) {
  const pathname = usePathname();

  return (
    <div className="sticky top-16 space-y-1">
      {links &&
        links.map((link) => (
          <Link
            key={link.href}
            href={link.scroll_id ? link.href + link.scroll_id : link.href}
            className={`block px-3 py-2 text-sm rounded-md transition-colors duration-100 ${
              pathname === link.href
                ? 'text-current dark:text-primary md:hover:bg-secondary'
                : 'text-muted-foreground md:hover:bg-secondary'
            }`}
          >
            <div>{link.label}</div>
          </Link>
        ))}
    </div>
  );
}
