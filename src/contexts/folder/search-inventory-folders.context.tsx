/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { folder } from "@/models";
import { searchInventoryFoldersService } from "@/services/pos/folder/folder.service";
import { useParams } from "next/navigation";
import {
  Dispatch,
  ReactNode,
  SetStateAction,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { useLocalStorage } from "usehooks-ts";

interface ValuesContext {
  resultsInventoryFolders: folder[] | null;
  isSearchInventoryFolders: boolean;
  clearSearchInventoryFolders(): void;
  searchInventoryFolders(): Promise<void>;
  setSearchValueInventoryFolders: Dispatch<SetStateAction<string>>;
  searchValueInventoryFolders: string;
}

const Context = createContext<ValuesContext | null>(null);

const Provider = ({ children }: { children: ReactNode }) => {
  const [resultsInventoryFolders, setResultsInventoryFolders] = useState<
    folder[] | null
  >(null);
  const [searchValueInventoryFolders, setSearchValueInventoryFolders] =
    useLocalStorage<string>("searchValueInventoryFolders", "");
  const [isSearchInventoryFolders, setIsSearchInventoryFolders] =
    useState(false);
  const { inventory_id }: { inventory_id: string } = useParams();

  function clearSearchInventoryFolders() {
    setResultsInventoryFolders(null);
    setSearchValueInventoryFolders("");
  }

  async function searchInventoryFolders() {
    setResultsInventoryFolders(null);
    if (searchValueInventoryFolders !== "") {
      setIsSearchInventoryFolders(true);
      const data = await searchInventoryFoldersService(inventory_id, [
        { name: "search", value: searchValueInventoryFolders },
      ]);
      setResultsInventoryFolders(data.folders);
      setIsSearchInventoryFolders(false);
    }
  }

  useEffect(() => {
    if (searchValueInventoryFolders === "") {
      clearSearchInventoryFolders();
    }
  }, [searchValueInventoryFolders]);

  return (
    <Context.Provider
      value={{
        isSearchInventoryFolders,
        resultsInventoryFolders,
        clearSearchInventoryFolders,
        searchInventoryFolders,
        setSearchValueInventoryFolders,
        searchValueInventoryFolders,
      }}
    >
      {children}
    </Context.Provider>
  );
};

const useValues = () => {
  const context = useContext(Context);
  if (!context) throw new Error("useValues must be used within a Provider");
  return context;
};

export {
  Provider as ProviderSearchInventoryFolders,
  useValues as useSearchInventoryFolders,
};
