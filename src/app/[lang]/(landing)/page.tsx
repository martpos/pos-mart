/* eslint-disable @next/next/no-img-element */
import { Spotlight } from '@/components/ui/spotlight';
import { BenefitsFeatures } from './_components/benefits-cards';
import { FAQ } from './_components/faq';
import { PlansAndPrices } from './_components/plans-and-prices';
import { WobbleCards } from './_components/scroll-reveal';
import { Testimonies } from './_components/testimonies';
import { CTAFinal } from './_components/cta-final';
import { Metadata } from 'next';
import { BorderBeam } from '@/components/ui/border-beam';
import { RainbowButton } from '@/components/ui/rainbow-button';

export const metadata: Metadata = {
  title: 'Mart POS: Tome el control total de su negocio al instante',
  description:
    'Gestione todos los aspectos de su negocio de forma rápida y precisa, desde el inventario hasta los informes, todo en un instante.',
};

export default function Page() {
  return (
    <div className="flex h-full flex-col gap-10 md:pt-5">
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20 fill-black dark:fill-white" />
      <div className="h-full w-full flex flex-col gap-10">
        <div className="gap-6 flex h-[calc(100dvh-200px)] flex-col items-center justify-center">
          <h1 className="text-5xl md:text-5xl lg:text-7xl xl:text-8xl font-semibold max-w-6xl mx-auto text-center mt-6 relative z-20 px-10 pt-6 bg-clip-text text-transparent bg-gradient-to-b from-neutral-800 via-neutral-600 to-neutral-900 dark:from-neutral-800 dark:via-white dark:to-white">
            Tome el control total de su negocio al instante
          </h1>
          <h2 className="font-normal text-muted-foreground text-center text-base md:text-xl dark:text-muted-dark px-10 max-w-2xl mx-auto relative z-10">
            <span className="inline-block align-top">
              Gestione todos los aspectos de su negocio de forma rápida y precisa, desde el inventario hasta los
              informes, todo en un instante.
            </span>
          </h2>
          <RainbowButton>Empieze Gratis</RainbowButton>
        </div>
        <div className="px-10 md:px-28">
          <div className="relative rounded-xl overflow-hidden">
            <img
              className="w-full shadow-md border h-full rounded-xl overflow-hidden"
              src="/martpos.webp"
              width={1000}
              height={1000}
              alt="martpos"
            />
            <BorderBeam />
          </div>
        </div>
        <div className="px-10"></div>
      </div>
      <div className="flex flex-col md:mt-10 px-10 gap-3 md:gap-6">
        <h2 className="max-w-5xl text-transparent bg-gradient-to-b from-neutral-800 via-neutral-600 to-neutral-900 dark:from-neutral-800 dark:via-white dark:to-white px-8 mx-auto text-center tracking-tight font-medium bg-clip-text text-4xl md:text-5xl md:leading-tight pt-4">
          Gestiona tu negocio de manera eficiente y rapida
        </h2>
        <BenefitsFeatures />
      </div>

      <div className="flex flex-col px-10 gap-14">
        <div className="flex flex-col gap-5">
          <h2 className="max-w-5xl text-transparent bg-gradient-to-b from-neutral-800 via-neutral-600 to-neutral-900 dark:from-neutral-800 dark:via-white dark:to-white px-8 mx-auto text-center tracking-tight font-medium bg-clip-text text-4xl md:text-5xl md:leading-tight pt-4">
            Un mundo lleno de posibilidades
          </h2>
          <p className="font-normal text-muted-foreground text-center text-base md:text-xl dark:text-muted-dark px-10 max-w-2xl mx-auto relative z-10">
            <span className="inline-block align-top">
              Explora todo lo que Mart POS tiene para ofrecerte. Con funcionalidades avanzadas y fáciles de usar
            </span>
          </p>
        </div>
        <WobbleCards />
      </div>

      <div className="w-full dark:bg-black bg-white  dark:bg-grid-white/[0.08] bg-grid-black/[0.1] relative flex items-center justify-center">
        <div className="absolute pointer-events-none inset-0 flex items-center justify-center dark:bg-black bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
        <div className="flex w-full relative z-30 flex-col md:mt-10 px-10 gap-3 md:gap-6">
          <h2 className="max-w-5xl px-8 mx-auto text-center tracking-tight font-mediumtext-4xl md:text-5xl pb-10 md:leading-tight">
            Elige el Plan Perfecto para tu Negocio
          </h2>
          <PlansAndPrices />
        </div>
      </div>

      <div className="flex flex-col pt-10 gap-14">
        <div className="flex flex-col gap-5 px-10">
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

      <div className="flex flex-col items-center pt-8 px-10 gap-8">
        <div className="flex flex-col gap-5">
          <h2 className="max-w-5xl font-medium text-transparent bg-gradient-to-b from-neutral-800 via-neutral-600 to-neutral-900 dark:from-neutral-800 dark:via-white dark:to-white px-8 mx-auto text-center tracking-tight bg-clip-text text-4xl md:text-5xl md:leading-tight pt-4">
            Preguntas Frecuentes (FAQ)
          </h2>
        </div>
        <FAQ />
      </div>

      <CTAFinal />
    </div>
  );
}
