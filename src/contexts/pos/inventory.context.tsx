/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { createInventoryProps, docsInventory } from "@/models";
import {
  createInventoryService,
  getInventoriesService,
} from "@/services/pos/inventory/inventory.service";
import { usePathname } from "next/navigation";
import {
  ReactNode,
  Suspense,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { toast } from "sonner";
import { useCounter } from "usehooks-ts";
import { useDictionary } from "../dictionary.context";

interface ValuesContext {
  inventories: docsInventory | undefined;
  loadingMoreInventories: boolean;
  isRefrehsInventories: boolean;
  ShowMoreInventories: () => void;
  refreshsInventories: () => void;
  createInventory: (data: createInventoryProps) => Promise<void>;
}

const Context = createContext<ValuesContext | null>(null);

const Provider = ({ children }: { children: ReactNode }): JSX.Element => {
  const [inventories, setInventories] = useState<docsInventory | undefined>(
    undefined
  );
  const [isCreatingInventory, setIsCreatingInventory] = useState(false);
  const [loadingMoreInventories, setLoadingMoreInventories] = useState(false);
  const {
    increment: nextPage,
    count: page,
    reset: resetPage,
  } = useCounter((inventories?.page ?? 1) + 1);
  const [isRefrehsInventories, setIsRefrehsInventories] = useState(false);
  const path = usePathname();
  const { lang } = useDictionary();

  const getInventories = async () => {
    setInventories(undefined)
    const docsInventories = await getInventoriesService();
    setInventories(docsInventories);
    resetPage();
  };

  const refreshsInventories = async () => {
    setIsRefrehsInventories(true);
    await getInventories();
    setIsRefrehsInventories(false);
  };

  const getCountInventories = async () => {
    const docsInventories = await getInventoriesService();
    const totalDocs = docsInventories?.totalDocs;
    setInventories({ ...inventories, totalDocs });
  };

  const ShowMoreInventories = async () => {
    if (inventories === undefined) {
      toast.loading("Loading Inventories plase wait..", {
        cancel: {
          label: "Close",
          onClick() {},
        },
      });
      return;
    }
    setLoadingMoreInventories(true);
    nextPage();

    const docsInventories = await getInventoriesService([
      { name: "page", value: page },
      { name: "limit", value: 20 },
    ]);
    if (page === docsInventories?.totalPages! + 1) {
      setLoadingMoreInventories(false);
      toast.warning("There is no more inventory to show", {
        cancel: {
          label: "Close",
          onClick() {},
        },
      });
      return;
    }
    const docs = docsInventories?.docs;
    const mergedDocs = inventories ? [...inventories?.docs!, ...docs!] : docs;
    setInventories({ ...inventories, docs: mergedDocs });
    setLoadingMoreInventories(false);
  };

  const createInventory = async (data: createInventoryProps) => {
    if (inventories === undefined) return;
    setIsCreatingInventory(true);
    if (isCreatingInventory) {
      toast.loading("Creating inventory", {
        duration: 500,
      });
    }
    const { code, message } = await createInventoryService(data);
    if (code === 400) {
      toast.error(message);
      setIsCreatingInventory(false);
      return;
    }
    if (code === 201) {
      toast.success(message);
      getCountInventories();
      setIsCreatingInventory(false);
      return;
    }
  };

  useEffect(() => {
    if (path !== `/${lang}/auth/login` && path !== `/${lang}/auth/register`) {
      getInventories();
    }
  }, []);

  return (
    <Suspense fallback={<div>loading inventories...</div>}>
      <Context.Provider
        value={{
          inventories,
          ShowMoreInventories,
          loadingMoreInventories,
          isRefrehsInventories,
          createInventory,
          refreshsInventories,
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
