import { TranslationsProvider } from '@/components';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/sonner';
import '@/config/env';
import initTranslations from '@/i18n';
import i18nConfig from '@/i18n-config';
import { InterceptorsClient } from '@/interceptors-client';
import { dir } from 'i18next';
import { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { notFound } from 'next/navigation';
import { NuqsAdapter } from 'nuqs/adapters/next/app';
import { StrictMode } from 'react';
import '../globals.css';

export const metadata: Metadata = {
  title: 'Mart POS',
};

interface Props {
  children: React.ReactNode;
  params: Promise<{
    lang: string;
  }>;
}

const inter = Inter({ subsets: ['latin'] });

export function generateStaticParams() {
  return i18nConfig.locales.map((lang) => ({
    lang,
  }));
}

const namespaces = ['home'];

export default async function RootLang({ children, params }: Readonly<Props>) {
  const { lang } = await params;
  const { resources } = await initTranslations(lang, namespaces);

  if (!i18nConfig.locales.includes(lang)) {
    notFound();
  }

  return (
    <html suppressHydrationWarning lang={lang} dir={dir(lang)}>
      <head>
        {/* <script src="https://unpkg.com/react-scan/dist/auto.global.js" async /> */}
        <link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className={inter.className}>
        <InterceptorsClient />
        <Toaster />
        <TranslationsProvider namespaces={namespaces} locale={lang} resources={resources}>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <NuqsAdapter>
              <StrictMode>{children}</StrictMode>
            </NuqsAdapter>
          </ThemeProvider>
        </TranslationsProvider>
      </body>
    </html>
  );
}
