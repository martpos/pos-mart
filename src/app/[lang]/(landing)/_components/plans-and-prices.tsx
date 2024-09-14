import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components';
import { PricingCard } from './pricing-card';

export function PlansAndPrices() {
  return (
    <div className="w-full flex justify-center">
      <Tabs defaultValue="yearly" className="w-full gap-5 flex items-center flex-col justify-center">
        <TabsList>
          <TabsTrigger value="month">Mes</TabsTrigger>
          <TabsTrigger value="yearly">Anual 10% Off</TabsTrigger>
        </TabsList>
        <TabsContent value="month">
          <div className="flex flex-wrap max-md:items-center max-md:flex-col gap-5 w-full justify-center">
            <PricingCard
              title="Plan Emprendedor"
              price="$9"
              description="Perfecto para pequeñas empresas o emprendedores que recién comienzan."
              ctaText="Comprar plan"
              features={[
                '1 Inventario',
                '50 Carpetas por inventario',
                '2000 Productos',
                '1 Caja registradora',
                'Cierres de caja ilimitados',
                '500 Facturas de ventas mensuales',
              ]}
              nonFeatures={['Bodegas', 'Sucursales', 'Catálogo', 'Clientes', 'Empleados']}
            />
            <PricingCard
              title="Plan Pro"
              price="$25"
              description="Ideal para negocios en crecimiento con una gestión de inventarios más compleja."
              ctaText="Comprar plan"
              features={[
                '8 Inventarios',
                '200 Carpetas por inventario',
                '6000 Productos',
                '5 Cajas registradoras',
                'Cierres de caja ilimitados',
                '4000 Facturas de ventas mensuales',
                '100 Clientes',
              ]}
              nonFeatures={['Bodegas', 'Sucursales', 'Catálogo', 'Empleados']}
              popular
            />
            <PricingCard
              title="Plan Plus"
              price="$45"
              description="Diseñado para empresas consolidadas que necesitan mayor capacidad de gestión."
              ctaText="Comprar plan"
              features={[
                '50 Inventarios',
                '800 Carpetas por inventario',
                '25.000 Productos',
                '40 Cajas registradoras',
                'Cierres de caja ilimitados',
                'Facturas de ventas ilimitadas',
                '400 Clientes',
                '100 Empleados',
                '4 Bodegas',
                '2 Sucursales',
                '1 Catálogo con 2000 productos',
              ]}
              nonFeatures={[]}
            />
            <PricingCard
              title="Plan Empresario"
              price="$70"
              description="La opción definitiva para grandes corporaciones con múltiples sedes y altos volúmenes de ventas."
              ctaText="Comprar plan"
              features={[
                '800 Inventarios',
                'Carpetas ilimitadas',
                '120.000 Productos',
                '100 Cajas registradoras',
                'Cierres de caja ilimitados',
                'Facturas de ventas ilimitadas',
                'Clientes ilimitados',
                '800 Empleados',
                '12 Bodegas',
                '5 Sucursales',
                '3 Catálogos con 2000 productos cada uno',
              ]}
              nonFeatures={[]}
            />
          </div>
        </TabsContent>
        <TabsContent value="yearly">
          <div className="flex flex-wrap max-md:items-center max-md:flex-col gap-5 w-full justify-center">
            <PricingCard
              title="Plan Emprendedor"
              price="$97"
              description="Perfecto para pequeñas empresas o emprendedores que recién comienzan."
              ctaText="Comprar plan"
              features={[
                '1 Inventario',
                '50 Carpetas por inventario',
                '2000 Productos',
                '1 Caja registradora',
                'Cierres de caja ilimitados',
                '500 Facturas de ventas mensuales',
              ]}
              type="yearly"
              nonFeatures={['Bodegas', 'Sucursales', 'Catálogo', 'Clientes', 'Empleados']}
            />
            <PricingCard
              title="Plan Pro"
              price="$270"
              description="Ideal para negocios en crecimiento con una gestión de inventarios más compleja."
              ctaText="Comprar plan"
              features={[
                '8 Inventarios',
                '200 Carpetas por inventario',
                '6000 Productos',
                '5 Cajas registradoras',
                'Cierres de caja ilimitados',
                '4000 Facturas de ventas mensuales',
                '100 Clientes',
              ]}
              type="yearly"
              nonFeatures={['Bodegas', 'Sucursales', 'Catálogo', 'Empleados']}
              popular
            />
            <PricingCard
              title="Plan Plus"
              price="$486"
              description="Diseñado para empresas consolidadas que necesitan mayor capacidad de gestión."
              ctaText="Comprar plan"
              features={[
                '50 Inventarios',
                '800 Carpetas por inventario',
                '25.000 Productos',
                '40 Cajas registradoras',
                'Cierres de caja ilimitados',
                'Facturas de ventas ilimitadas',
                '400 Clientes',
                '100 Empleados',
                '4 Bodegas',
                '2 Sucursales',
                '1 Catálogo con 2000 productos',
              ]}
              type="yearly"
              nonFeatures={[]}
            />
            <PricingCard
              title="Plan Empresario"
              price="$756"
              description="La opción definitiva para grandes corporaciones con múltiples sedes y altos volúmenes de ventas."
              ctaText="Comprar plan"
              features={[
                '800 Inventarios',
                'Carpetas ilimitadas',
                '120.000 Productos',
                '100 Cajas registradoras',
                'Cierres de caja ilimitados',
                'Facturas de ventas ilimitadas',
                'Clientes ilimitados',
                '800 Empleados',
                '12 Bodegas',
                '5 Sucursales',
                '3 Catálogos con 2000 productos cada uno',
              ]}
              type="yearly"
              nonFeatures={[]}
            />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
