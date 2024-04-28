import { inventoryInstance as inventory } from "./inventory.instance";
import { handleAuthErrors } from "@/interceptors/handle-auth-errors";
import { setTokenInterceptor } from "@/interceptors";
import {
  docsInventory,
  createInventoryProps,
  resInventoryCud,
  getAInventoryReturn,
} from "@/models";
import { query, queryString } from "@/utilities";

inventory.interceptors.request.use(setTokenInterceptor);
inventory.interceptors.response.use((response) => response, handleAuthErrors);

export const getInventoriesService = async (
  querys?: query[] | undefined
): Promise<docsInventory | undefined> => {
  try {
    const query = queryString(
      querys ?? [
        { name: "page", value: 1 },
        { name: "limit", value: 20 },
      ]
    );
    const res = await inventory.get(`/inventories?${query}`);
    return res.data.inventory;
  } catch (error) {
    return undefined;
  }
};

export const createInventoryService = async (
  create: createInventoryProps
): Promise<resInventoryCud> => {
  try {
    const res = await inventory.post("/inventory", create);
    return res.data;
  } catch (error: any) {
    return error.response.data;
  }
};

export const getAInventoryService = async (
  id: string
): Promise<getAInventoryReturn> => {
  try {
    const res = await inventory.get(`/inventory/${id}`);
    return res.data;
  } catch (error: any) {
    return error.response.data;
  }
};
