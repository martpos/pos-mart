"use client";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
export const useLanguage = () => {
  const { t: translation } = useTranslation("global");
  const [lang, setLang] = useState<string | undefined>(undefined);

  useEffect(() => {
    let value;
    value = localStorage.getItem("lang") || "en";
    setLang(value);
  }, []);

  const setLanguage = (l: "en" | "es") => {};

  interface tlType {
    path: string;
  }

  const tl = ({ path = "path" }: tlType) => {
    const t = (key: string) => {
      return translation(`${path}.${key}`);
    };
    return { t, path };
  };

  return { setLanguage, lang, tl };
};
