/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { docsInventory } from "@/models";
import { getInventoriesService } from "@/services/pos/inventory/inventory.service";
import { useSession } from "next-auth/react";
import {
  ReactNode,
  Suspense,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

interface ValuesContext {
  inventories: docsInventory | undefined;
  showMoreInventories: () => void;
  loadingMoreInventories: boolean;
  showMoreInventoriesDisable: boolean;
}

const Context = createContext<ValuesContext | null>(null);

const Provider = ({ children }: { children: ReactNode }): JSX.Element => {
  const { data: session } = useSession();
  const [inventories, setInventories] = useState<docsInventory | undefined>(
    undefined
  );
  const [loadingMoreInventories, setLoadingMoreInventories] = useState(false);
  const [showMoreInventoriesDisable, setShowMoreInventoriesDisable] = useState(
    inventories?.page! >= inventories?.totalPages!
  );

  const getInventories = async (page?: number): Promise<docsInventory> => {
    const docsInventories = await getInventoriesService([
      { name: "page", value: page ?? 10 },
    ]);
    setInventories(docsInventories);
    return docsInventories!;
  };

  const showMoreInventories = async () => {
    setLoadingMoreInventories(true);

    let nextPage = (inventories?.page ?? 0) + 1;
    if (nextPage > (inventories?.totalPages ?? 0)) {
      nextPage = inventories?.totalPages ?? 1;
    }

    const isMorePages = inventories?.page! + 1 >= inventories?.totalPages!;

    const docsInventories = await getInventoriesService([
      { name: "page", value: nextPage },
    ]);
    const docs = docsInventories?.docs;
    const mergedDocs = inventories ? [...inventories?.docs!, ...docs!] : docs;

    if (!isMorePages) {
      setInventories({ ...inventories, docs: mergedDocs, page: nextPage });
      setLoadingMoreInventories(false);
      return;
    }
    setShowMoreInventoriesDisable(true);
    setLoadingMoreInventories(false);
  };

  useEffect(() => {
    if (session === null) return;
    if (session !== undefined) {
      getInventories();
    }
  }, [session]);

  return (
    <Suspense fallback={<div>loading inventories...</div>}>
      <Context.Provider
        value={{
          inventories,
          showMoreInventories,
          loadingMoreInventories,
          showMoreInventoriesDisable,
        }}
      >
        {children}
      </Context.Provider>
    </Suspense>
  );
};

const useValues = () => {
  const context = useContext(Context);
  if (!context) throw new Error("useValues must be used within a Provider");
  return context;
};

export { Provider as InventoriesProvider, useValues as useInventories };
