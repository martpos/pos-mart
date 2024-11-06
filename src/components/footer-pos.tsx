import Link from 'next/link';
import { LogoMart, MARTPOS } from './logo-mart';

export function FooterPOS({ lang }: { lang: string }) {
  return (
    <footer className="border-t dark:bg-card bg-accent">
      <div className="mx-auto max-w-[820px] overflow-hidden px-6 py-5">
        <div className="flex mb-6">
          <Link href={`/${lang}`} className="flex items-center space-x-2">
            <LogoMart size={30} />
            <MARTPOS size={18} />
          </Link>
        </div>
        <nav
          className="-mb-6 columns-2 sm:flex sm:justify-center sm:space-x-12"
          aria-label="Footer"
        >
          <div className="pb-2">
            <Link
              href={`/${lang}`}
              className="text-sm leading-6 text-muted-foreground hover:text-current"
            >
              Inicio
            </Link>
          </div>
          <div className="pb-2">
            <Link
              href={`/${lang}/pricing`}
              className="text-sm leading-6 text-muted-foreground hover:text-current"
            >
              Planes y Precios
            </Link>
          </div>
          <div className="pb-2">
            <Link
              href={`/${lang}/contact`}
              className="text-sm leading-6 text-muted-foreground hover:text-current"
            >
              Contacto
            </Link>
          </div>
          <div className="pb-2">
            <Link
              href={`/${lang}/terms`}
              className="text-sm leading-6 text-muted-foreground hover:text-current"
            >
              Términos y Condiciones
            </Link>
          </div>
          <div className="pb-2">
            <Link
              href={`/${lang}/privacy`}
              className="text-sm leading-6 text-muted-foreground hover:text-current"
            >
              Política de Privacidad
            </Link>
          </div>
        </nav>
        <p className="mt-10 text-center text-xs leading-5 text-muted-foreground">
          &copy; 2024 Mart, Inc. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
