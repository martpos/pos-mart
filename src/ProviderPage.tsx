"use client";
import { children } from "./types";
import { HeaderPage } from "./components/header-page";
import { usePathname } from "next/navigation";
import { Toaster } from "./components/ui/toaster";
import { Toaster as ToasterSonner } from "@/components/ui/sonner";
import { ThemeProvider } from "./components/theme/theme-provider";

export function ProviderPage({ children }: children) {
  const path = usePathname();

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {path !== "/auth/login" && path !== "/auth/register" && <HeaderPage />}
      {children}
      <Toaster />
      <ToasterSonner position="top-right" theme="light" duration={3000} />
    </ThemeProvider>
  );
}
