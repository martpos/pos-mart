"use client";
import { BadgesType } from "@/Patterns";
import { useInventories, useInventoryFolders } from "@/context-mart";
import { useFolderProducts } from "@/context-mart/pos/products/getFolderProducts";
import { useLanguage } from "@/hooks";
import { PlanFree } from "@/subscriptionPlans";
import { useParams, useRouter } from "next/navigation";

type TypeInput = "text" | "password" | "email" | "number";

interface Input {
  title: string;
  required: boolean;
  type: TypeInput;
  register: string;
}

export const useValuesProducts = () => {
  const { tl } = useLanguage();
  const { push } = useRouter();
  const { inventory_id, folder_id }: any = useParams();
  const { dataFolderProducts } = useFolderProducts();
  const { dataInventoryFolders } = useInventoryFolders();
  const { dataInventories } = useInventories();

  const CountPage = dataFolderProducts?.page ?? 1;
  const CountPageFolder = dataInventoryFolders?.page ?? 1;
  const CountPageInventory = dataInventories?.page ?? 1;
  const { path } = tl({
    path: "page.inventories.inventory_id.folder_id.create_product",
  });
  const ip = tl({ path: `${path}.input` });

  const next = () => {
    if (dataFolderProducts === undefined) return;
    const count = CountPage + 1;
    push(
      `/inventories/${inventory_id}/${folder_id}?ip=${CountPageInventory}&fp=${CountPageFolder}&pp=${count}`
    );
  };

  const back = () => {
    if (dataFolderProducts === undefined) return;
    const count = CountPage - 1;
    push(
      `/inventories/${inventory_id}/${folder_id}?ip=${CountPageInventory}&fp=${CountPageFolder}&pp=${count}`
    );
  };
  const badgesFree: BadgesType[] = [
    {
      label: "Products",
      fact: `${
        dataFolderProducts?.totalDocs ?? 0
      }/${PlanFree.products.toLocaleString()}`,
      icon: "file",
    },
  ];

  const badges: BadgesType[] = [
    {
      label: "Products",
      fact: `${dataFolderProducts?.totalDocs ?? 0}`,
      icon: "file",
    },
  ];

  const InputProducts: Input[][] = [
    [
      { title: ip.t("name"), register: "name", required: true, type: "text" },
      { title: ip.t("code"), register: "code", required: true, type: "text" },
    ],
    [
      {
        title: ip.t("description"),
        register: "description",
        required: false,
        type: "text",
      },
    ],
    [
      {
        title: ip.t("category"),
        register: "category",
        required: false,
        type: "text",
      },
    ],
    [
      {
        title: ip.t("quantity"),
        register: "quantity",
        required: true,
        type: "number",
      },
      {
        title: ip.t("initial_cost"),
        register: "initial_cost",
        required: true,
        type: "number",
      },
      {
        title: ip.t("base_price"),
        register: "base_price",
        required: true,
        type: "number",
      },
    ],
    [
      {
        title: ip.t("taxes"),
        register: "taxes",
        required: true,
        type: "text",
      },
      {
        title: ip.t("final_price"),
        register: "final_price",
        required: true,
        type: "text",
      },
    ],
  ];
  return { next, back, InputProducts, badgesFree, badges };
};
