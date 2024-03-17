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
    push(`/inventories/${inventory_id}/?fp=${count}`);
  };

  const back = () => {
    if (dataInventoryFolders === undefined) return;
    const count = CountPage - 1;
    push(`/inventories/${inventory_id}/?fp=${count}`);
  };

  const badgesFree: BadgesType[] = [
    {
      label: "Folders",
      fact: `${dataInventoryFolders?.totalDocs ?? 0}/${PlanFree.folders}`,
      icon: "folder",
    },
    {
      label: "Products",
      fact: `${dataInventoryProducts?.totalDocs ?? 0}/${(
        PlanFree.products * PlanFree.folders
      ).toLocaleString()}`,
      icon: "file",
    },
  ];

  const badges: BadgesType[] = [
    {
      label: "Folders",
      fact: `${dataInventoryFolders?.totalDocs ?? 0}`,
      icon: "folder",
    },
    {
      label: "Products",
      fact: `${dataInventoryProducts?.totalDocs ?? 0}`,
      icon: "file",
    },
  ];

  return { next, back, badgesFree, badges };
};
