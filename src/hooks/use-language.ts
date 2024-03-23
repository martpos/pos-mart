"use client";
import { useTranslation } from "react-i18next";
import { useLocalStorage } from "./use-localStorage";

interface tlType {
  path: string;
}

export const useLanguage = () => {
  const {
    t: translation,
    i18n: { changeLanguage },
  } = useTranslation("global");
  const [lang, setLang] = useLocalStorage<string>("lang", "en", {
    json: false,
  });

  const setLanguage = (l: "en" | "es") => {
    changeLanguage(l);
    setLang(l);
  };

  const tl = ({ path = "path" }: tlType) => {
    const t = (key: string) => {
      return translation(`${path}.${key}`);
    };
    return { t, path };
  };

  return { setLanguage, lang, tl };
};
