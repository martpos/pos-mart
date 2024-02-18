"use client";
import { AuthProvider, ProfileUserProvider, FolderProvider } from "./context";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { children } from "./types";
import { HeaderPage } from "./components/header-page";
import { usePathname } from "next/navigation";
import { SessionProvider } from "next-auth/react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as ToasterSonner } from "@/components/ui/sonner";
import { FooterPage } from "./components/footer-page";
import { InventoryProvider } from "./context/inventory";
import { ProductProvider } from "./context/product";
import { useTheme } from "next-themes";

export function MartProvider({ children }: children) {
  const path = usePathname();
  const { resolvedTheme } = useTheme();
  return (
    <SessionProvider>
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        <AuthProvider>
          <ProfileUserProvider>
            <InventoryProvider>
              <FolderProvider>
                <ProductProvider>
                  {path !== "/auth/login" && path !== "/auth/register" && (
                    <HeaderPage />
                  )}
                  {children}
                  {path !== "/auth/login" && path !== "/auth/register" && (
                    <FooterPage />
                  )}
                </ProductProvider>
              </FolderProvider>
            </InventoryProvider>
            <Toaster />
            <ToasterSonner
              closeButton
              richColors
              position="top-right"
              theme="light"
            />
          </ProfileUserProvider>
        </AuthProvider>
      </ThemeProvider>
    </SessionProvider>
  );
}
