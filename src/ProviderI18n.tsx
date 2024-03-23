"use client";

import i18next from "i18next";
import LenguageEs from "./translation/es/global.json";
import LenguageEn from "./translation/en/global.json";
import { I18nextProvider, initReactI18next } from "react-i18next";
import { children } from "./types";
import { useLanguage } from "./hooks";
import { useEffect } from "react";

const languageFromLocalStorage =
  typeof window !== "undefined" ? localStorage.getItem("language") : null;
const defaultLanguage = languageFromLocalStorage || "en";

i18next.use(initReactI18next).init({
  interpolation: { escapeValue: false },
  lng: defaultLanguage,
  resources: {
    es: {
      global: LenguageEs,
    },
    en: {
      global: LenguageEn,
    },
  },
});

export function ProviderI18n({ children }: children) {
  const { lang } = useLanguage();

  useEffect(() => {
    if (lang) {
      i18next.changeLanguage(lang);
    }
  }, [lang]);
  return <I18nextProvider i18n={i18next}>{children}</I18nextProvider>;
}
