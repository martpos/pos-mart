"use client";
import { children } from "./types";
import { SessionProvider } from "next-auth/react";
import { ProviderI18n } from "./ProviderI18n";
import { ProviderApi } from "./ProviderApi";
import { ProviderPage } from "./ProviderPage";

export function MartProvider({ children }: children) {
  return (
    <ProviderI18n>
      <SessionProvider>
        <ProviderApi>
          <ProviderPage>{children}</ProviderPage>
        </ProviderApi>
      </SessionProvider>
    </ProviderI18n>
  );
}
