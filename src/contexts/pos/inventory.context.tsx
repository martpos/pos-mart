/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { createInventoryProps, docsInventory } from "@/models";
import {
  createInventoryService,
  getInventoriesService,
} from "@/services/pos/inventory/inventory.service";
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

interface ValuesContext {
  inventories: docsInventory | undefined;
  loadingMoreInventories: boolean;
  ShowMoreInventories: () => void;
  createInventory: (data: createInventoryProps) => Promise<void>;
}

const Context = createContext<ValuesContext | null>(null);

const Provider = ({ children }: { children: ReactNode }): JSX.Element => {
  const [inventories, setInventories] = useState<docsInventory | undefined>(
    undefined
  );
  const [loadingMoreInventories, setLoadingMoreInventories] = useState(false);
  const { increment: nextPage, count: page } = useCounter(
    (inventories?.page ?? 1) + 1
  );

  const getInventories = async (): Promise<docsInventory> => {
    const docsInventories = await getInventoriesService([
      { name: "page", value: 1 },
    ]);
    setInventories(docsInventories);
    return docsInventories!;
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
    if (page >= inventories?.totalPages! + 1) {
      toast.warning("There is no more inventory to show", {
        cancel: {
          label: "Close",
          onClick() {},
        },
      });
      return;
    }
    nextPage();
    setLoadingMoreInventories(true);
    const docsInventories = await getInventoriesService([
      { name: "page", value: page },
    ]);
    const docs = docsInventories?.docs;
    const mergedDocs = inventories ? [...inventories?.docs!, ...docs!] : docs;
    setInventories({ ...inventories, docs: mergedDocs });
    setLoadingMoreInventories(false);
  };

  const createInventory = async (data: createInventoryProps) => {
    if (inventories === undefined) {
      toast.info("Loading inventories please wait...");
      return;
    }
    toast.promise(createInventoryService(data), {
      loading: "Creating Inventory",
      success({ message }) {
        getCountInventories();
        return message;
      },
      error: "Error creating Inventory",
      action: {
        label: "View Inventory",
        onClick() {},
      },
    });
  };

  useEffect(() => {
    getInventories();
  }, []);

  return (
    <Suspense fallback={<div>loading inventories...</div>}>
      <Context.Provider
        value={{
          inventories,
          ShowMoreInventories,
          loadingMoreInventories,
          createInventory,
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
