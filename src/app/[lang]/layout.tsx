import Logo from "../../../public/favicon.svg";
import { ThemeProvider } from "@/components";
import { GeistSans } from "geist/font/sans";
import { defaultLocale } from "@/middleware";
import { Metadata } from "next";
import "@/app/globals.css";

interface Props {
  children: React.ReactNode;
  params: { lang: string };
}

export const metadata: Metadata = {
  title: "Mart POS",
  description:
    "Optimize your business with our POS system: fast, simple and easy to use. Increase your efficiency and improve the customer experience with our intuitive solution.",
  icons: [
    {
      rel: "icon",
      type: "image/x-icon",
      url: Logo,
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

export default function RootLang({ children, params }: Props) {
  return (
    <html lang={params.lang ?? defaultLocale}>
      <body className={GeistSans.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
