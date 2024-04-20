import { inventoryInstance as inventory } from "./inventory.instance";
import { setTokenInterceptor } from "@/interceptors";
import { docsInventory, createInventoryProps, resInventoryCud } from "@/models";
import { query, queryString } from "@/utilities";

inventory.interceptors.request.use(setTokenInterceptor);

export const getInventoriesService = async (
  querys?: query[] | undefined
): Promise<docsInventory | undefined> => {
  const query = queryString(querys ?? [{ name: "page", value: 1 }]);
  const res = await inventory.get(`/inventories?${query}`);
  return res.data.inventory;
};

export const createInventoryService = async (
  create: createInventoryProps
): Promise<resInventoryCud> => {
  const res = await inventory.post("/inventory", create);
  return res.data;
};
