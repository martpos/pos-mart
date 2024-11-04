export { metadata } from './metadata';
import { Provider } from '@/provider';
import { detectLanguage, getDictionary } from '@/utilities';
import { GeistSans } from 'geist/font/sans';
import { headers } from 'next/headers';
import '../globals.css';

interface Props {
  children: React.ReactNode;
  params: { lang: string };
}

export default async function RootLang({ children, params: { lang } }: Readonly<Props>) {
  let acceptLanguage = headers().get('accept-language') || 'en-US,en;q=0.5';
  const { langDetected } = detectLanguage(acceptLanguage);
  const dict = await getDictionary(lang);

  return (
    <html suppressHydrationWarning lang={lang ?? langDetected}>
      <body id="t" className={GeistSans.className}>
        <Provider dict={dict!} lang={lang}>
          {children}
        </Provider>
      </body>
    </html>
  );
}
