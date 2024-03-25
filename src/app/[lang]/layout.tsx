import { GeistSans } from "geist/font/sans";
import { defaultLocale } from "@/middleware";
import { Metadata } from "next";

interface Props {
  children: React.ReactNode;
  params: { lang: string };
}

export const metadata: Metadata = {
  title: "Mart POS",
  description:
    "Optimize your business with our POS system: fast, simple and easy to use. Increase your efficiency and improve the customer experience with our intuitive solution.",
};

export default function Root({ children, params }: Props) {
  return (
    <html lang={params.lang ?? defaultLocale}>
      <body className={GeistSans.className}>{children}</body>
    </html>
  );
}
