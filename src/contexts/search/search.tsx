/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useLocalStorage as useLS } from "usehooks-ts";
import { PropsSearchProvider, ValuesContext } from "./types";

const Context = createContext<ValuesContext<any> | null>(null);

function SearchProvider<ResultsType>(props: PropsSearchProvider<ResultsType>) {
  const { children, funcSearch, localStorageName = "searchValue" } = props;
  const [results, setResults] = useState<ResultsType | null>(null);
  const [searchValue, setSearchValue] = useLS<string>(localStorageName, "");
  const [isSearch, setIsSearch] = useState(false);

  function clearSearch() {
    setResults(null);
    setSearchValue("");
  }

  async function startSearch() {
    setResults(null);
    if (searchValue !== "") {
      setIsSearch(true);
      if (funcSearch) {
        const data = await funcSearch(searchValue);
        setResults(data);
      }
      setIsSearch(false);
    }
  }

  useEffect(() => {
    if (searchValue === "") {
      clearSearch();
    }
  }, [searchValue]);

  return (
    <Context.Provider
      value={{
        startSearch,
        clearSearch,
        results,
        isSearch,
        setSearchValue,
        searchValue,
      }}
    >
      {children}
    </Context.Provider>
  );
}

function useSearch<ResultsType>() {
  const context = useContext(Context);
  if (!context) throw new Error("useValues must be used within a Provider");
  return context as ValuesContext<ResultsType>;
}

export { SearchProvider, useSearch };
