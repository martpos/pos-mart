import { Button } from '@/components';

export function CTAFinal() {
  return (
    <div className="flex flex-col items-center py-8 pb-16 px-10 gap-8">
      <div className="flex flex-col gap-5">
        <h2 className="max-w-5xl font-medium text-transparent bg-gradient-to-b from-neutral-800 via-neutral-600 to-neutral-900 dark:from-neutral-800 dark:via-white dark:to-white px-8 mx-auto text-center tracking-tight bg-clip-text text-4xl md:text-5xl md:leading-tight pt-4">
          Lleva el Control Total de tu Negocio
        </h2>
        <p className="font-normal text-muted-foreground text-center text-base md:text-xl dark:text-muted-dark px-10 max-w-2xl mx-auto relative z-10">
          <span className="inline-block align-top">
            Gestiona inventarios, cajas registradoras y mucho más, todo en un solo lugar. Empieza a optimizar tu negocio
            con la plataforma más eficiente y fácil de usar del mercado.
          </span>
        </p>
      </div>
      <Button size="lg" className="h-12 px-8 w-fit">
        Comienza hoy mismo gratis
      </Button>
    </div>
  );
}
