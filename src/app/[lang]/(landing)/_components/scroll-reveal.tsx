import { WobbleCard } from '@/components/ui/wobble-card';
import Image from 'next/image';

const content = [
  {
    title: 'Gestión de Proveedores',
    description:
      'Agrega y organiza a tus proveedores de manera eficiente. Mantén un seguimiento detallado de tus relaciones comerciales y gestiona tus compras con facilidad.',
    image: '/martpos.webp',
  },
  {
    title: 'Catálogo de Productos para Clientes',
    description:
      'Crea y publica un catálogo personalizado de productos para que tus clientes puedan verlos fácilmente. Mejora la visibilidad de tus productos y potencia tus ventas.',
    image: '/martpos.webp',
  },
  {
    title: 'Gestión de Clientes y Empleados',
    description:
      'Mantén un registro detallado de tus clientes y empleados. Administra la información de tus empleados y clientes para ofrecer una experiencia personalizada.',
    image: '/martpos.webp',
  },
];

export function AlternatingCards() {
  return (
    <div className="p-10 flex gap-10 items-center flex-col">
      {content.map((item, index) => (
        <div
          key={index}
          className={`flex flex-col md:flex-row ${index % 2 === 0 ? 'md:flex-row-reverse' : ''} items-center gap-36`}
        >
          <Image
            src={item.image}
            width={500}
            height={500}
            className="h-96 w-96 max-md:order-2 object-cover rounded-lg"
            alt={item.title}
            priority
          />
          <div className="w-full md:max-w-xl max-md:order-1 text-center md:text-left">
            <h3 className="text-2xl font-bold">{item.title}</h3>
            <p className="mt-4 text-muted-foreground">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

import React from 'react';

export function WobbleCards() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 max-w-7xl mx-auto w-full">
      <WobbleCard
        containerClassName="col-span-1 lg:col-span-2 h-full bg-green-800 min-h-[500px] lg:min-h-[300px]"
        className=""
      >
        <div className="max-w-xs">
          <h2 className="text-left text-balance text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
            Gestión de Proveedores
          </h2>
          <p className="mt-4 text-left  text-base/6 text-neutral-200">
            Agrega y organiza a tus proveedores de manera eficiente. Mantén un seguimiento detallado de tus relaciones
            comerciales y gestiona tus compras con facilidad.
          </p>
        </div>
        <Image
          src="/martpos.webp"
          width={500}
          height={500}
          alt="linear demo image"
          className="absolute -right-4 lg:-right-[40%] grayscale filter -bottom-10 object-contain rounded-2xl"
        />
      </WobbleCard>
      <WobbleCard containerClassName="col-span-1 min-h-[300px]">
        <h2 className="max-w-80  text-left text-balance text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
          Catálogo de Productos para Clientes
        </h2>
        <p className="mt-4 max-w-[26rem] text-left  text-base/6 text-neutral-200">
          Crea y publica un catálogo personalizado de productos para que tus clientes puedan verlos fácilmente. Mejora
          la visibilidad de tus productos y potencia tus ventas.
        </p>
      </WobbleCard>
      <WobbleCard containerClassName="col-span-1 lg:col-span-3 bg-yellow-900 min-h-[500px] lg:min-h-[600px] xl:min-h-[300px]">
        <div className="max-w-sm">
          <h2 className="max-w-sm md:max-w-lg  text-left text-balance text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
            Gestión de Clientes y Empleados
          </h2>
          <p className="mt-4 max-w-[26rem] text-left  text-base/6 text-neutral-200">
            Mantén un registro detallado de tus clientes y empleados. Administra la información de tus empleados y
            clientes para ofrecer una experiencia personalizada.
          </p>
        </div>
        <Image
          src="/martpos.webp"
          width={500}
          height={500}
          alt="linear demo image"
          className="absolute -right-10 md:-right-[40%] lg:-right-[20%] -bottom-10 object-contain rounded-2xl"
        />
      </WobbleCard>
    </div>
  );
}
