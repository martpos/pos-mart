"use client";

import { cn, Dictionary } from "@/models";
import { createContext, useContext } from "react";

interface values {
  dict: Dictionary;
  lang: string;
}

interface Props extends cn, values {}

const DictionaryContext = createContext({});

export const DictionaryProvider = ({ children, dict, lang }: Props) => (
  <DictionaryContext.Provider value={{ dict, lang }}>
    {children}
  </DictionaryContext.Provider>
);

export const useDictionary = () => useContext(DictionaryContext) as values;
