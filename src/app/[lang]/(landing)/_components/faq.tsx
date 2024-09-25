import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export function FAQ() {
  return (
    <div>
      <Accordion defaultValue="item-1" type="single" className="w-full max-w-[900px]">
        <AccordionItem value="item-1">
          <AccordionTrigger>¿Qué es Mart POS?</AccordionTrigger>
          <AccordionContent>
            Mart POS es una solución integral de punto de venta que gestiona inventarios, cajas registradoras y más,
            todo en una plataforma fácil de usar. Está diseñado para optimizar las operaciones comerciales y mejorar la
            eficiencia.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>¿Cómo empiezo con Mart POS?</AccordionTrigger>
          <AccordionContent>
            Puedes comenzar con Mart POS registrándote para una prueba gratuita en nuestro sitio web. Luego, podrás
            configurar tu cuenta y empezar a usar todas las funcionalidades que ofrecemos.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger>¿Mart POS ofrece soporte técnico?</AccordionTrigger>
          <AccordionContent>
            Sí, ofrecemos soporte técnico dedicado a nuestros usuarios. Puedes contactar a nuestro equipo a través de
            correo electrónico o chat en vivo para asistencia.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-4">
          <AccordionTrigger>¿Qué planes están disponibles para Mart POS?</AccordionTrigger>
          <AccordionContent>
            Mart POS ofrece varios planes adaptados a diferentes necesidades empresariales. Consulta nuestra sección de
            precios para ver los detalles y elegir el plan que mejor se adapte a tu negocio.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-5">
          <AccordionTrigger>¿Cómo se gestionan los inventarios en Mart POS?</AccordionTrigger>
          <AccordionContent>
            Los inventarios se gestionan de manera eficiente con un sistema de carpetas que permite organizar los
            productos. Puedes añadir, editar y monitorear el stock en tiempo real.
          </AccordionContent>
        </AccordionItem>
        {/* <AccordionItem value="item-6">
            <AccordionTrigger>¿Puedo integrar Mart POS con otros sistemas?</AccordionTrigger>
            <AccordionContent>
              Sí, Mart POS se integra con diversas herramientas y sistemas para facilitar la gestión de tu negocio.
              Revisa nuestra documentación para conocer las opciones de integración disponibles.
            </AccordionContent>
          </AccordionItem> */}
      </Accordion>
    </div>
  );
}
