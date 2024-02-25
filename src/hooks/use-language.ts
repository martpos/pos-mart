"use  client";

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

export const useLanguage = () => {
  const {
    t: translation,
    i18n: { changeLanguage: changeLang },
  } = useTranslation("global");
  const [lang, setLang] = useState<string>();

  useEffect(() => {
    const l = localStorage.getItem("lang");
    if (l !== null) {
      setLang(l);
    } else {
      setLang("en");
    }
  }, []);

  const changeLanguage = (l: "en" | "es") => {
    changeLang(l);
    setLang(l);
  };

  interface tlType {
    path: string;
  }

  const tl = ({ path = "path" }: tlType) => {
    const t = (key: string) => {
      return translation(`${path}.${key}`);
    };
    return { t, path };
  };

  useEffect(() => {
    if (lang === undefined) return;
    localStorage.setItem("lang", lang);
  }, [lang]);

  return { changeLanguage, lang, tl };
};
