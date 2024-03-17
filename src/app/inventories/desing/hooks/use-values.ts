"use client";
import { BadgesType } from "@/Patterns";
import { useFolders, useInventories, useProducts } from "@/context-mart";
import { PlanFree } from "@/subscriptionPlans";
import { useRouter } from "next/navigation";

export const useValues = () => {
  const { dataInventories } = useInventories();
  const { dataProducts } = useProducts();
  const { dataFolders } = useFolders();
  const { push } = useRouter();

  const countPage = dataInventories?.page ?? 1;
  const route = "/inventories?ip=";

  const next = () => {
    const count = countPage + 1;
    push(route + count);
  };

  const back = () => {
    const count = countPage - 1;
    push(route + count);
  };

  const badgesFree: BadgesType[] = [
    {
      label: "Inventories",
      fact: `${dataInventories?.totalDocs ?? 0}/${PlanFree.inventories}`,
      icon: "box",
    },
    {
      label: "Folders",
      fact: `${dataFolders?.totalDocs ?? 0}/${
        PlanFree.folders * PlanFree.inventories
      }`,
      icon: "folder",
    },
    {
      label: "Products",
      fact: `${dataProducts?.totalDocs ?? 0}/${(
        PlanFree.products *
        PlanFree.folders *
        PlanFree.inventories
      ).toLocaleString()}`,
      icon: "file",
    },
  ];

  const badges: BadgesType[] = [
    {
      label: "Inventories",
      fact: `${dataInventories?.totalDocs ?? 0}`,
      icon: "box",
    },
    {
      label: "Folders",
      fact: `${dataFolders?.totalDocs ?? 0}`,
      icon: "folder",
    },
    {
      label: "Products",
      fact: `${dataProducts?.totalDocs ?? 0}`,
      icon: "file",
    },
  ];

  return { badgesFree, badges, back, next };
};
