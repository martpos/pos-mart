import { MartProvider } from "../Provider";
import { children } from "@/types";
import { GeistSans } from "geist/font/sans";
import type { Metadata } from "next";
import "@/sass/index.css";
import "@/sass/tailwind.css";

export const metadata: Metadata = {
  title: "Mart POS",
  description: "Mart POS",
  icons: [
    {
      rel: "icon",
      type: "image/x-icon",
      url: "/favicon-mart.png",
    },
  ],
};

export default function RootLayout({ children }: children) {
  return (
    <html lang="en" suppressHydrationWarning className={GeistSans.className}>
      <body className="tracking-tight">
        <MartProvider>{children}</MartProvider>
      </body>
    </html>
  );
}
