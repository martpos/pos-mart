import { LayoutPage, Providers } from '@/components';
import { defaultLocale } from '@/middleware';
import { getDictionary } from '@/utilities/dictionaries';
import { GeistSans } from 'geist/font/sans';
import { Metadata } from 'next';
import { SearchInventoryProvider, DictionaryProvider, InventoriesProvider, InventoryActionsProvider } from '@/contexts';
import './globals.css';
import { SessionProvider } from '@/contexts/session';
import { decryptToken } from '@/utilities/get-session';

interface Props {
  children: React.ReactNode;
  params: { lang: string };
}

export const metadata: Metadata = {
  title: 'POS Mart',
  description:
    'Optimize your business with our POS system: fast, simple and easy to use. Increase your efficiency and improve the customer experience with our intuitive solution.',
  icons: [
    {
      rel: 'icon',
      type: 'image/x-icon',
      url: '/favicon.svg',
    },
  ],
  keywords: [
    'Point of Sale Software',
    'Barcode Scanner',
    'Cash Register',
    'Inventory Management Software',
    'POS',
    'Point of Sale Software',
  ],
  category: 'Software POS',
  creator: 'Mart',
  authors: [{ name: 'Jefferson Lopez' }],
  publisher: 'Jefferson Lopez',
  formatDetection: {
    email: true,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: '/en',
    languages: {
      es: '/es',
    },
  },
};

export default async function RootLang({ children, params }: Readonly<Props>) {
  const dict = await getDictionary(params.lang);
  const tokenData = await decryptToken();

  return (
    <html lang={params.lang ?? defaultLocale}>
      <body className={GeistSans.className}>
        <SessionProvider data={tokenData!} isAuth={tokenData ? true : false}>
          <DictionaryProvider lang={params.lang} dict={dict}>
            <Providers>
              <LayoutPage dict={dict} lang={params.lang}>
                <InventoriesProvider>
                  <SearchInventoryProvider>
                    <InventoryActionsProvider>{children}</InventoryActionsProvider>
                  </SearchInventoryProvider>
                </InventoriesProvider>
              </LayoutPage>
            </Providers>
          </DictionaryProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
