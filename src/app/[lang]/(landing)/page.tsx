import { Button } from '@/components';
import { Spotlight } from '@/components/ui/spotlight';
import { BenefitsFeatures } from './_components/benefits-cards';
import { ContainerScroll } from '@/components/ui/container-scroll-animation';
import Image from 'next/image';

export default function Page({}: { params: { lang: string } }) {
  return (
    <div className="flex flex-col gap-10 md:pt-5 pb-5">
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20 fill-black dark:fill-white" />
      <ContainerScroll
        titleComponent={
          <div className="h-[450px] md:h-[600px] gap-6 flex flex-col items-center justify-center">
            <h1 className="text-5xl md:text-5xl lg:text-7xl xl:text-8xl font-semibold max-w-6xl mx-auto text-center mt-6 relative z-20 px-10 pt-6 bg-clip-text text-transparent bg-gradient-to-b from-neutral-800 via-neutral-700 to-neutral-700 dark:from-neutral-800 dark:via-white dark:to-white">
              Tome el control total de su negocio al instante
            </h1>
            <h2 className="font-normal text-center text-base md:text-xl text-muted-foreground dark:text-muted-dark px-10 max-w-2xl mx-auto relative z-10">
              <span className="inline-block align-top">
                Gestione todos los aspectos de su negocio de forma rápida y precisa, desde el inventario hasta los
                informes, todo en un instante.
              </span>
            </h2>
            <Button size="lg">Comienze ahora</Button>
            <div className="md:h-[50px]"></div>
          </div>
        }
      >
        <Image
          src={`/linear.webp`}
          alt="hero"
          height={720}
          width={1400}
          className="mx-auto rounded-2xl object-cover h-full object-left-top"
          draggable={false}
        />
      </ContainerScroll>
      <div className="flex flex-col md:mt-10 px-10 gap-3 md:gap-6">
        <h2 className="max-w-5xl px-8 mx-auto text-center tracking-tight font-normal bg-clip-text text-3xl md:text-5xl md:leading-tight pt-4">
          Gestiona tu negocio de manera eficiente
        </h2>
        <BenefitsFeatures />
      </div>
    </div>
  );
}
