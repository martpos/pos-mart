import { MartProvider } from "../Provider";
import { children } from "@/types";
import type { Metadata } from "next";
import "@/sass/index.css";
import "@/sass/tailwind.css";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  title: "Mart",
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
    <html lang="en" suppressHydrationWarning>
      <body>
        <MartProvider>{children}</MartProvider>
        <Toaster />
      </body>
    </html>
  );
}
