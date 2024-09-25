'use client';

import { InfiniteMovingCards } from '@/components/ui/infinite-moving-cards';

export function Testimonies() {
  return (
    <div className="h-[20rem] rounded-md flex flex-col antialiased items-center justify-center relative overflow-hidden">
      <InfiniteMovingCards items={testimonials} direction="right" speed="slow" />
    </div>
  );
}

const testimonials = [
  {
    quote: 'Mart POS ha transformado la manera en que manejo mi tienda. ¡Todo es más fácil y rápido!',
    name: 'Sofía Gutiérrez',
    title: 'Dueña de Tienda de Ropa',
  },
  {
    quote:
      'La gestión de inventarios nunca había sido tan simple. Gracias a Mart POS, tengo más tiempo para atender a mis clientes.',
    name: 'Carlos Ramírez',
    title: 'Propietario de Supermercado',
  },
  {
    quote:
      'Con Mart POS, controlar mis cajas registradoras y productos es más rápido y eficiente. ¡Lo recomiendo al 100%!',
    name: 'Elena Martínez',
    title: 'Administradora de Tienda de Electrónica',
  },
  {
    quote: 'Antes llevaba todo en papel, ahora con Mart POS todo está organizado, ahorrándome horas cada semana.',
    name: 'Miguel Fernández',
    title: 'Dueño de Tienda de Ferretería',
  },
  {
    quote:
      'Mart POS me ha ayudado a optimizar mi negocio con sus funcionalidades de control de inventarios por carpetas. ¡Es increíble!',
    name: 'Ana López',
    title: 'Propietaria de Panadería',
  },
];
