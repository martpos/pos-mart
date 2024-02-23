"use client";
import { children } from "./types";
import { SessionProvider } from "next-auth/react";
import { ProviderI18n } from "./ProviderI18n";
import { ProviderApi } from "./ProviderApi";
import { ProviderPage } from "./ProviderPage";

export function MartProvider({ children }: children) {
  return (
    <SessionProvider>
      <ProviderI18n>
        <ProviderApi>
          <ProviderPage>{children}</ProviderPage>
        </ProviderApi>
      </ProviderI18n>
    </SessionProvider>
  );
}
