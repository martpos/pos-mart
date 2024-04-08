/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { docsInventory } from "@/models";
import { getInventoriesService } from "@/services/pos/inventory/inventory.service";
import { useSession } from "next-auth/react";
import { useSearchParams } from "next/navigation";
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
}

const Context = createContext<ValuesContext | null>(null);
const defaultInventories: docsInventory = { docs: [], page: 1, totalDocs: 0 };

const Provider = ({ children }: { children: ReactNode }): JSX.Element => {
  const { data: session } = useSession();
  const page = useSearchParams().get("inv_pg");
  const [inventories, setInventories] = useState<docsInventory | undefined>(
    defaultInventories
  );

  const getInventories = async () => {
    const docsInventories = await getInventoriesService([
      { name: "page", value: page ?? 1 },
    ]);
    setInventories(docsInventories);
  };

  useEffect(() => {
    if (session === null) return;
    if (session !== undefined) {
      getInventories();
    }
  }, [session]);

  return (
    <Suspense fallback={<div>loading inventories...</div>}>
      <Context.Provider value={{ inventories }}>{children}</Context.Provider>
    </Suspense>
  );
};

const useValues = () => {
  const context = useContext(Context);
  if (!context) throw new Error("useValues must be used within a Provider");
  return context;
};

export { Provider as InventoriesProvider, useValues as useInventories };
