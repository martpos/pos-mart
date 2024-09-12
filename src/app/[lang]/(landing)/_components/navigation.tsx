import Link from 'next/link';

export function Navigation({ lang }: { lang: string }) {
  return (
    <nav className="hidden md:flex space-x-4">
      <Link href={`/${lang}`} className="text-sm text-foreground/80 hover:text-foreground">
        Home
      </Link>
      <Link href={`/${lang}/pricing`} className="text-sm text-foreground/80 hover:text-foreground">
        Pricing
      </Link>
    </nav>
  );
}
