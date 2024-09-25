export { metadata } from './metadata';
import { defaultLocale } from '@/middleware';
import { Provider } from '@/provider';
import { getDictionary } from '@/utilities';
import { GeistSans } from 'geist/font/sans';
import '../globals.css';

interface Props {
  children: React.ReactNode;
  params: { lang: string };
}

export default async function RootLang({ children, params: { lang } }: Readonly<Props>) {
  const dict = await getDictionary(lang);

  return (
    <html lang={lang ?? defaultLocale}>
      <body id="t" className={GeistSans.className}>
        <Provider dict={dict!} lang={lang}>
          {children}
        </Provider>
      </body>
    </html>
  );
}
