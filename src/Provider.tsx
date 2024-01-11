"use client";
import { AuthProvider, ProfileUserProvider, FolderProvider } from "./context";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { children } from "./interface";
import { HeaderPage } from "./components/header-page";
import { usePathname } from "next/navigation";
import { SessionProvider } from "next-auth/react";
import { Toaster } from "@/components/ui/toaster";
import { FooterPage } from "./components/footer-page";
import { InventoryProvider } from "./context/inventory";
import { ProductProvider } from "./context/product";

export function MartProvider({ children }: children) {
  const path = usePathname();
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
          </ProfileUserProvider>
        </AuthProvider>
      </ThemeProvider>
    </SessionProvider>
  );
}
