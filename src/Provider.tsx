"use client";
import { AuthProvider, ProfileUserProvider, FolderProvider } from "./context";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { children } from "./types";
import { HeaderPage } from "./components/header-page";
import { usePathname } from "next/navigation";
import { SessionProvider } from "next-auth/react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as ToasterSonner } from "@/components/ui/sonner";
import { InventoryProvider } from "./context/inventory";
import { ProductProvider } from "./context/product";
import { I18nextProvider } from "react-i18next";
import i18next from "i18next";
import LenguageEn from "./translation/en/global.json";
import LenguageEs from "./translation/es/global.json";

export function MartProvider({ children }: children) {
  const path = usePathname();
  const lang = () => {
    if (typeof window !== "undefined") {
      const lang = localStorage.getItem("lang");
      if (lang === null) {
        return "en";
      } else if (lang === "es") {
        return "es";
      } else if (lang === "en") {
        return "en";
      } else {
        return "en";
      }
    }
  };

  i18next.init({
    interpolation: { escapeValue: false },
    lng: lang(),
    resources: {
      es: {
        global: LenguageEs,
      },
      en: {
        global: LenguageEn,
      },
    },
  });

  return (
    <SessionProvider>
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        <I18nextProvider i18n={i18next}>
          <AuthProvider>
            <ProfileUserProvider>
              <InventoryProvider>
                <FolderProvider>
                  <ProductProvider>
                    {path !== "/auth/login" && path !== "/auth/register" && (
                      <HeaderPage />
                    )}
                    {children}
                  </ProductProvider>
                </FolderProvider>
              </InventoryProvider>
              <Toaster />
              <ToasterSonner
                position="top-right"
                theme="light"
                duration={3000}
              />
            </ProfileUserProvider>
          </AuthProvider>
        </I18nextProvider>
      </ThemeProvider>
    </SessionProvider>
  );
}
