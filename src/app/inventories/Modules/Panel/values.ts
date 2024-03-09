import { BadgesType } from "@/Patterns";
import { useGetFolders, useGetInventories, useGetProducts } from "@/hooks";
import { PlanFree } from "@/subscriptionPlans";
import { useRouter } from "next/navigation";

export const useValues = () => {
  const { dataInventory } = useGetInventories();
  const { dataProducts } = useGetProducts();
  const { dataFolders } = useGetFolders();
  const { push } = useRouter();

  const countPage = dataInventory?.page ?? 1;
  const route = "/inventories?inventory_page=";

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
      fact: `${dataInventory?.totalDocs ?? 0}/${PlanFree.inventories}`,
    },
    {
      label: "Folders",
      fact: `${dataFolders?.totalDocs ?? 0}/${
        PlanFree.folders * PlanFree.inventories
      }`,
    },
    {
      label: "Products",
      fact: `${dataProducts?.totalDocs ?? 0}/${(
        PlanFree.products *
        PlanFree.folders *
        PlanFree.inventories
      ).toLocaleString()}`,
    },
  ];

  const badges: BadgesType[] = [
    {
      label: "Inventories",
      fact: `${dataInventory?.totalDocs ?? 0}`,
    },
    {
      label: "Folders",
      fact: `${dataFolders?.totalDocs ?? 0}`,
    },
    {
      label: "Products",
      fact: `${dataProducts?.totalDocs ?? 0}`,
    },
  ];

  return { badgesFree, badges, back, next };
};
