/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { createInventoryProps, docsInventory } from "@/models";
import {
  createInventoryService,
  deleteInventoryService,
  getInventoriesService,
} from "@/services/pos/inventory/inventory.service";
import { usePathname, useRouter } from "next/navigation";
import {
  ReactNode,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { toast } from "sonner";
import { useCounter } from "usehooks-ts";
import { useDictionary } from "../../dictionary.context";

interface ValuesContext {
  inventories: docsInventory | undefined;
  loadingMoreInventories: boolean;
  isRefrehsInventories: boolean;
  thereIsMoreInventoryToLoad: boolean;
  thereInventoriesCreated: boolean;
  isDeletingInventory: boolean;
  ShowMoreInventories: () => void;
  refreshsInventories: () => void;
  createInventory: (data: createInventoryProps) => Promise<void>;
  deleteInventory: (inventory_id: string, href?: string) => Promise<void>;
}

const Context = createContext<ValuesContext | null>(null);

const Provider = ({ children }: { children: ReactNode }): JSX.Element => {
  const [inventories, setInventories] = useState<docsInventory | undefined>();
  const [isCreatingInventory, setIsCreatingInventory] = useState(false);
  const [loadingMoreInventories, setLoadingMoreInventories] = useState(false);
  const [isRefrehsInventories, setIsRefrehsInventories] = useState(false);
  const [thereInventoriesCreated, setThereInventoriesCreated] = useState(false);
  const [thereIsMoreInventoryToLoad, setThereIsMoreInventoryToLoad] =
    useState(true);
  const [isDeletingInventory, setIsDeletingInventory] = useState(false);
  const { push } = useRouter();

  const path = usePathname();
  const { lang } = useDictionary();
  const { increment: nextPage, count: page, reset: resetPage } = useCounter(2);

  const getInventories = async () => {
    setInventories(undefined);
    const docsInventories = await getInventoriesService();
    setInventories(docsInventories);
    resetPage();
  };

  const refreshsInventories = async () => {
    setIsRefrehsInventories(true);
    await getInventories();
    setIsRefrehsInventories(false);
    resetPage();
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
      getInventories();
      resetPage();
      setIsCreatingInventory(false);
      return;
    }
  };

  const deleteInventory = async (inventory_id: string, href?: string) => {
    setIsDeletingInventory(true);
    const data = await deleteInventoryService(inventory_id);
    toast.success(data.message, {
      cancel: {
        label: "Close",
        onClick() {},
      },
    });
    setIsDeletingInventory(false);
    refreshsInventories();
    href && push(`/${lang}` + href);
  };

  useEffect(() => {
    if (inventories !== undefined) {
      setThereInventoriesCreated(inventories?.totalDocs === 0);
      if (inventories?.docs?.length === inventories?.totalDocs) {
        setThereIsMoreInventoryToLoad(false);
      }
    }
  }, [inventories]);

  useEffect(() => {
    if (path !== `/${lang}/auth/login` && path !== `/${lang}/auth/register`) {
      getInventories();
    }
  }, []);

  return (
    <Context.Provider
      value={{
        inventories,
        ShowMoreInventories,
        loadingMoreInventories,
        isRefrehsInventories,
        createInventory,
        refreshsInventories,
        thereIsMoreInventoryToLoad,
        thereInventoriesCreated,
        deleteInventory,
        isDeletingInventory,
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

export { Provider as InventoriesProvider, useValues as useInventories };
