'use client';

import {
  IconBox,
  IconBuildingStore,
  IconBuildingWarehouse,
  IconChartPie,
  IconClipboardList,
  IconFolder,
  IconLock,
  IconReceipt,
} from '@tabler/icons-react';

import { cn } from '@/lib/utils';

export function BenefitsFeatures() {
  const features = [
    {
      title: 'Gestión Avanzada de Inventarios',
      description: 'Controla y organiza tus productos con facilidad, todo en tiempo real.',
      icon: <IconBuildingWarehouse className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: 'Sistema de Carpetas para Productos',
      description: 'Organiza tus productos en carpetas para una mejor categorización y eficiencia.',
      icon: <IconFolder className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: 'Adaptado para Todo Tipo de Negocios',
      description:
        'Desde farmacias hasta tiendas de ropa y mayoristas, Mart POS se adapta a negocios pequeños y medianos.',
      icon: <IconClipboardList className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: 'Gestión de Cajas Registradoras',
      description: 'Asigna inventarios específicos a tus cajas registradoras para un control total.',
      icon: <IconBox className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: 'Cierres y Reportes de Caja',
      description: 'Genera reportes detallados de ventas y ganancias al cerrar cada caja.',
      icon: <IconReceipt className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: 'Gestión de Sucursales y Bodegas',
      description: 'Asigna bodegas e inventarios a tus sucursales para mejorar la logística y el control de stock.',
      icon: <IconBuildingStore className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: 'Seguridad en Inventarios y Cajas',
      description: 'Protege tus inventarios y cajas registradoras con sistemas de seguridad avanzados.',
      icon: <IconLock className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: 'Dashboard con Métricas Profesionales',
      description: 'Monitorea el rendimiento de tu negocio en tiempo real con métricas avanzadas.',
      icon: <IconChartPie className="h-4 w-4 text-neutral-500" />,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4  relative z-10 py-10 max-w-7xl mx-auto">
      {features.map((feature, index) => (
        <Feature key={feature.title} {...feature} index={index} />
      ))}
    </div>
  );
}

const Feature = ({
  title,
  description,
  icon,
  index,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  index: number;
}) => {
  return (
    <div
      className={cn(
        'flex flex-col lg:border-r rounded-md py-10 relative group/feature dark:border-neutral-800',
        (index === 0 || index === 4) && 'lg:border-l dark:border-neutral-800',
        index < 4 && 'lg:border-b dark:border-neutral-800',
      )}
    >
      {index < 4 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-t from-neutral-100 dark:from-neutral-800 to-transparent pointer-events-none" />
      )}
      {index >= 4 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-b from-neutral-100 dark:from-neutral-800 to-transparent pointer-events-none" />
      )}
      <div className="mb-4 relative z-10 px-10 text-neutral-600 dark:text-neutral-400">{icon}</div>
      <div className="text-lg font-bold mb-2 relative z-10 px-10">
        <div className="absolute rounded-md left-0 inset-y-0 h-6 group-hover/feature:h-8 w-1 rounded-tr-full rounded-br-full bg-neutral-300 dark:bg-neutral-700 group-hover/feature:bg-blue-500 transition-all duration-200 origin-center" />
        <span className="group-hover/feature:translate-x-2 transition duration-200 inline-block text-neutral-800 dark:text-neutral-100">
          {title}
        </span>
      </div>
      <p className="text-sm text-neutral-600 dark:text-neutral-300 max-w-xs relative z-10 px-10">{description}</p>
    </div>
  );
};
