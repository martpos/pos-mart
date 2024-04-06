"use client";

import { cn, Dictionary } from "@/models";
import { createContext, useContext } from "react";

interface values {
  dict: Dictionary;
}

interface Props extends cn, values {}

const DictionaryContext = createContext({});

export const DictionaryProvider = async ({ children, dict }: Props) => (
  <DictionaryContext.Provider value={{ dict }}>
    {children}
  </DictionaryContext.Provider>
);

export const useDictionary = () => useContext(DictionaryContext) as values;
