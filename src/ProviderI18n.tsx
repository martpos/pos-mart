"use client";

import i18next from "i18next";
import LenguageEs from "./translation/es/global.json";
import LenguageEn from "./translation/en/global.json";
import { I18nextProvider } from "react-i18next";
import { children } from "./types";

export function ProviderI18n({ children }: children) {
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
    } else {
      return "en";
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
  return <I18nextProvider i18n={i18next}>{children}</I18nextProvider>;
}
