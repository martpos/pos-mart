export { metadata } from './metadata';
import { defaultLocale } from '@/middleware';
import { Provider } from '@/provider';
import { GeistSans } from 'geist/font/sans';
import '../globals.css';

interface Props {
  children: React.ReactNode;
  params: { lang: string };
}

export default function RootLang({ children, params }: Readonly<Props>) {
  return (
    <html lang={params.lang ?? defaultLocale}>
      <body id="t" className={GeistSans.className}>
        <Provider lang={params.lang}>{children}</Provider>
      </body>
    </html>
  );
}
