"use client";
import { children } from "./types";
import { HeaderPage } from "./components/header-page";
import { usePathname } from "next/navigation";
import { Toaster } from "./components/ui/toaster";
import { Toaster as ToasterSonner } from "@/components/ui/sonner";
import { ThemeProvider } from "./components/theme/theme-provider";
import { Skeleton } from "./components/ui/skeleton";
import { ComponentValidator } from "./components/ComponentValidator";
import { useLanguage } from "./hooks";
import { LoadingPage } from "./app/inventories/LoadingPage";
import { LayoutPage } from "./components/LayoutPage";

export function ProviderPage({ children }: children) {
  const path = usePathname();
  const { lang } = useLanguage();

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <ComponentValidator
        condition={lang !== undefined}
        elementCheck={
          <>
            {path !== "/auth/login" && path !== "/auth/register" && (
              <HeaderPage />
            )}
            {children}
          </>
        }
        elementFaild={
          <div className="pt-2 h-[92.8px] w-full">
            <div className="px-3">
              <Skeleton className="h-[85px]" />
            </div>
            <LayoutPage>
              <LoadingPage />
            </LayoutPage>
          </div>
        }
      />
      <Toaster />
      <ToasterSonner position="bottom-right" theme="light" duration={3000} />
    </ThemeProvider>
  );
}
