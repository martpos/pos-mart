import { Dictionary } from "@/models";
import "server-only";

const dictionaries: Record<string, () => Promise<Dictionary>> = {
  en: () => import("@/dictionaries/en.json").then((module) => module.default),
  es: () => import("@/dictionaries/es.json").then((module) => module.default),
};

export const getDictionary = async (locale: string) => {
  const dictionaryFunc = dictionaries[locale];
  return dictionaryFunc();
};
