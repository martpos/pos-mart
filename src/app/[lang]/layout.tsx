export { metadata } from './metadata';
import { defaultLocale, locales } from '@/middleware';
import { Provider } from '@/provider';
import { getDictionary } from '@/utilities';
import { GeistSans } from 'geist/font/sans';
import { headers } from 'next/headers';
import Negotiator from 'negotiator';
import { match } from '@formatjs/intl-localematcher';
import '../globals.css';

interface Props {
  children: React.ReactNode;
  params: { lang: string };
}

export default async function RootLang({ children, params: { lang } }: Readonly<Props>) {
  let acceptLanguage = { 'accept-language': headers().get('accept-language') || 'en-US,en;q=0.5' };
  let languages = new Negotiator({
    headers: acceptLanguage,
  }).languages();
  const matchDefaultLocale = match(languages, locales, defaultLocale);
  const dict = await getDictionary(lang);

  return (
    <html lang={lang ?? matchDefaultLocale}>
      <body id="t" className={GeistSans.className}>
        <Provider dict={dict!} lang={lang}>
          {children}
        </Provider>
      </body>
    </html>
  );
}
