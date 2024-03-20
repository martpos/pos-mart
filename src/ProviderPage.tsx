"use client";
import { children } from "./types";
import { HeaderPage } from "./components/header-page";
import { useParams, usePathname } from "next/navigation";
import { Toaster } from "./components/ui/toaster";
import { Toaster as ToasterSonner } from "@/components/ui/sonner";
import { ThemeProvider } from "./components/theme/theme-provider";
import { useTheme } from "next-themes";

export function ProviderPage({ children }: children) {
  const path = usePathname();
  const { cash_registers_id } = useParams();

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <>
        {path !== "/auth/login" &&
          path !== "/auth/register" &&
          path !== `/c/${cash_registers_id}` && (
            <>
              <HeaderPage />
            </>
          )}
        {children}
      </>

      <Toaster />
      <ToasterSonner position="bottom-right" richColors duration={3000} />
    </ThemeProvider>
  );
}
