import { inventoryInstance as inventory } from "./inventory.instance";
import { setTokenInterceptor } from "@/interceptors";
import { docsInventory } from "@/models";
import { query, queryString } from "@/utilities";

inventory.interceptors.request.use(setTokenInterceptor);

export const getInventoriesService = async (
  querys?: query[] | undefined
): Promise<docsInventory | undefined> => {
  const query = queryString(querys ?? [{ name: "page", value: 1 }]);
  const res = await inventory.get(`/inventories?${query}`);
  return res.data.inventory;
};

export const createInventory = async () => {
  return await inventory.post("/inventory", { name: "inventory" });
};
