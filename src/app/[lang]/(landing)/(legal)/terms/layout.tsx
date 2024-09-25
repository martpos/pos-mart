import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Mart POS: Términos y Condiciones',
  description:
    'Lee nuestros términos y condiciones para entender las reglas y políticas que rigen el uso de nuestro sitio y servicios.',
};
export default function LayoutTerms({ children }: { children: React.ReactNode }) {
  return children;
}
