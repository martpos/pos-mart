"use client";
import { BadgesType } from "@/Patterns";
import { useInventoryFolders, useInventoryProducts } from "@/context-mart";
import { PlanFree } from "@/subscriptionPlans";
import { useParams, useRouter } from "next/navigation";

export const useValuesInventory = () => {
  const { inventory_id }: any = useParams();
  const { push } = useRouter();
  const { dataInventoryFolders } = useInventoryFolders();
  const { dataInventoryProducts } = useInventoryProducts();
  const CountPage = dataInventoryFolders?.page ?? 1;

  const next = () => {
    if (dataInventoryFolders === undefined) return;
    const count = CountPage + 1;
    push(`/inventories/${inventory_id}/?folder_page=${count}`);
  };

  const back = () => {
    if (dataInventoryFolders === undefined) return;
    const count = CountPage - 1;
    push(`/inventories/${inventory_id}/?folder_page=${count}`);
  };

  const badgesFree: BadgesType[] = [
    {
      label: "Folders",
      fact: `${dataInventoryFolders?.totalDocs ?? 0}/${PlanFree.folders}`,
    },
    {
      label: "Products",
      fact: `${dataInventoryProducts?.totalDocs ?? 0}/${(
        PlanFree.products * PlanFree.folders
      ).toLocaleString()}`,
    },
  ];

  const badges: BadgesType[] = [
    {
      label: "Folders",
      fact: `${dataInventoryFolders?.totalDocs ?? 0}`,
    },
    {
      label: "Products",
      fact: `${dataInventoryProducts?.totalDocs ?? 0}`,
    },
  ];

  return { next, back, badgesFree, badges };
};
