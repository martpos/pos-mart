"use client";

import { SessionProvider } from "next-auth/react";
import { ThemeProvider } from ".";
import { Toaster } from "sonner";
import { AccountProvider } from "@/contexts";

export function Providers({ children }: { children?: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem
      disableTransitionOnChange
    >
      <SessionProvider>
        <AccountProvider>{children}</AccountProvider>
        <Toaster position="top-center" />
      </SessionProvider>
    </ThemeProvider>
  );
}
