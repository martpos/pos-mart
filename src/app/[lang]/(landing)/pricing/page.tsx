import { Button } from '@/components';
import { PlansAndPrices } from '../_components/plans-and-prices';
import { Testimonies } from '../_components/testimonies';

export default function PagePricing() {
  return (
    <div className="flex min-h-screen flex-col gap-10 md:pt-5 pb-5">
      <div className="w-full dark:bg-black bg-white dark:bg-grid-white/[0.08] bg-grid-black/[0.1] relative flex items-center justify-center">
        <div className="absolute pointer-events-none inset-0 flex items-center justify-center dark:bg-black bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
        <div className="flex w-full relative z-30 flex-col md:mt-10 px-10 md:gap-6">
          <div className="flex flex-col gap-5 py-10">
            <h2 className="max-w-5xl px-8 mx-auto text-center tracking-tight font-semibold text-5xl md:text-6xl md:leading-tight">
              Explora el Plan adecuado. Mas rapides y orden para tu negocio
            </h2>
            <p className="font-normal text-muted-foreground text-center text-base md:text-xl dark:text-muted-dark px-5 max-w-2xl mx-auto relative z-10">
              Descubre nuestras opciones de precios diseñadas para satisfacer las necesidades de tu negocio. Desde
              planes básicos hasta opciones avanzadas, te ofrecemos flexibilidad y valor para impulsar tu éxito.
            </p>
          </div>
          <PlansAndPrices />
        </div>
      </div>

      <div className="flex flex-col pt-10 px-10 gap-14">
        <div className="flex flex-col gap-5">
          <h2 className="max-w-5xl text-transparent bg-gradient-to-b from-neutral-800 via-neutral-600 to-neutral-900 dark:from-neutral-800 dark:via-white dark:to-white px-8 mx-auto text-center tracking-tight font-medium bg-clip-text text-4xl md:text-5xl md:leading-tight pt-4">
            Lo Que Dicen Nuestros Clientes
          </h2>
          <p className="font-normal text-muted-foreground text-center text-base md:text-xl dark:text-muted-dark px-10 max-w-2xl mx-auto relative z-10">
            <span className="inline-block align-top">
              Descubre cómo nuestro sistema pos ha ayudado a negocios como el tuyo a crecer.
            </span>
          </p>
        </div>
        <Testimonies />
      </div>

      <div className="flex flex-col items-center py-8 pb-16 px-10 gap-8">
        <div className="flex flex-col gap-5">
          <h2 className="max-w-5xl font-medium text-transparent bg-gradient-to-b from-neutral-800 via-neutral-600 to-neutral-900 dark:from-neutral-800 dark:via-white dark:to-white px-8 mx-auto text-center tracking-tight bg-clip-text text-4xl md:text-5xl md:leading-tight pt-4">
            No esperes mas y descrubre todo lo que tenemos para su negocio
          </h2>
          <p className="font-normal text-muted-foreground text-center text-base md:text-xl dark:text-muted-dark px-10 max-w-2xl mx-auto relative z-10">
            <span className="inline-block align-top">
              Gestiona inventarios, cajas registradoras y mucho más, todo en un solo lugar. Empieza a optimizar tu
              negocio con la plataforma más eficiente y fácil de usar del mercado.
            </span>
          </p>
        </div>
        <Button size="lg" className="h-12 px-8 w-fit">
          Comienza hoy mismo gratis
        </Button>
      </div>
    </div>
  );
}
