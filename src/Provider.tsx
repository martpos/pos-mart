"use client";
import { children } from "./types";
import { SessionProvider } from "next-auth/react";
import { ProviderI18n } from "./ProviderI18n";
import { ProviderApi } from "./ProviderApi";
import { ProviderPage } from "./ProviderPage";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";

const queryClient = new QueryClient();

export function MartProvider({ children }: children) {
  return (
    <ProviderI18n>
      <SessionProvider>
        <ProviderApi>
          <QueryClientProvider client={queryClient}>
            <ProviderPage>{children}</ProviderPage>
          </QueryClientProvider>
        </ProviderApi>
      </SessionProvider>
    </ProviderI18n>
  );
}
