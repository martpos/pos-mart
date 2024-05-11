/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useParams } from "next/navigation";
import { ReactNode, createContext, useContext, useEffect } from "react";
import { useLocalStorage } from "usehooks-ts";

interface ValuesContext {
  isOpen: boolean | undefined;
  openFolder: any | undefined;
  openAFolder: (id: string) => void;
  closeAFolder: () => void;
}

const Context = createContext<ValuesContext | null>(null);

const Provider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useLocalStorage<boolean>("isOpenFolder", false);
  const [openFolder, setOpenFolder] = useLocalStorage<string | null>(
    "open-folder-id",
    null
  );
  const [inventory, setInventory] = useLocalStorage<string | null>(
    "inventory-id",
    null
  );
  const { inventory_id }: { inventory_id: string } = useParams();

  const openAFolder = (id: string) => setOpenFolder(id);
  const closeAFolder = () => setOpenFolder(null);

  useEffect(() => {
    setInventory(inventory_id);
    if (inventory !== inventory_id) {
      closeAFolder();
      return;
    }
  }, [inventory_id]);

  useEffect(() => {
    openFolder === null ? setIsOpen(false) : setIsOpen(true);
  }, [openFolder]);

  return (
    <Context.Provider
      value={{
        isOpen,
        openFolder,
        openAFolder,
        closeAFolder,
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

export { Provider as OpenFolderProvider, useValues as useOpenFolder };
