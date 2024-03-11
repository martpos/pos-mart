import { BadgesType } from "@/Patterns";
import { PlanFree } from "@/subscriptionPlans";
import { TypeFetchFolders } from "@/types/folder";
import { TypeFetchProducts } from "@/types/product";
import { useParams, useRouter } from "next/navigation";

interface useValuesTypes {
  dataFolders: TypeFetchFolders | undefined;
  dataProducts: TypeFetchProducts | undefined;
}

export const useValuesFolder = ({
  dataFolders,
  dataProducts,
}: useValuesTypes) => {
  const { inventory_id }: any = useParams();
  const { push } = useRouter();
  const CountPage = dataFolders?.page ?? 1;

  const next = () => {
    if (dataFolders === undefined) return;
    const count = CountPage + 1;
    push(`/inventories/${inventory_id}/?folder_page=${count}`);
  };

  const back = () => {
    if (dataFolders === undefined) return;
    const count = CountPage - 1;
    push(`/inventories/${inventory_id}/?folder_page=${count}`);
  };

  const badgesFree: BadgesType[] = [
    {
      label: "Folders",
      fact: `${dataFolders?.totalDocs ?? 0}/${PlanFree.folders}`,
    },
    {
      label: "Products",
      fact: `${dataProducts?.totalDocs ?? 0}/${(
        PlanFree.products * PlanFree.folders
      ).toLocaleString()}`,
    },
  ];

  const badges: BadgesType[] = [
    {
      label: "Folders",
      fact: `${dataFolders?.totalDocs ?? 0}`,
    },
    {
      label: "Products",
      fact: `${dataProducts?.totalDocs ?? 0}`,
    },
  ];

  return { next, back, badgesFree, badges };
};
