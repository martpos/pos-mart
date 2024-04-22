import { Metadata } from "next";
import { LayoutPage, Providers } from "@/components";
import { GeistSans } from "geist/font/sans";
import { defaultLocale } from "@/middleware";
import { getDictionary } from "@/utilities/dictionaries";
import "./globals.css";
import { DictionaryProvider, InventoriesProvider } from "@/contexts";

interface Props {
  children: React.ReactNode;
  params: { lang: string };
}

export const metadata: Metadata = {
  description:
    "Optimize your business with our POS system: fast, simple and easy to use. Increase your efficiency and improve the customer experience with our intuitive solution.",
  icons: [
    {
      rel: "icon",
      type: "image/x-icon",
      url: "/favicon.svg",
    },
  ],
  keywords: [
    "Point of Sale Software",
    "Barcode Scanner",
    "Cash Register",
    "Inventory Management Software",
    "POS",
    "Point of Sale Software",
  ],
  category: "Software POS",
  creator: "Mart",
  authors: [{ name: "Jefferson Lopez" }],
  publisher: "Jefferson Lopez",
  formatDetection: {
    email: true,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/en",
    languages: {
      es: "/es",
    },
  },
};

export default async function RootLang({ children, params }: Readonly<Props>) {
  const dict = await getDictionary(params.lang);

  return (
    <html lang={params.lang ?? defaultLocale}>
      <head>
        <title translate="no">POS - Mart</title>
      </head>
      <body className={GeistSans.className}>
        <DictionaryProvider lang={params.lang} dict={dict}>
          <Providers>
            <LayoutPage dict={dict} lang={params.lang}>
              <InventoriesProvider>{children}</InventoriesProvider>
            </LayoutPage>
          </Providers>
        </DictionaryProvider>
      </body>
    </html>
  );
}
