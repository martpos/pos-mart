import { inventoryInstance as inventory } from "./inventory.instance";
import { handleAuthErrors } from "@/interceptors/handle-auth-errors";
import { setTokenInterceptor } from "@/interceptors";
import {
  docsInventory,
  createInventoryProps,
  resInventoryCud,
  getAInventoryReturn,
  editInventoryProps,
  resDeleteInventory,
  resDeleteInventoryContent,
} from "@/models";
import { query, queryString } from "@/utilities";
import { deleteInventoryFolderService } from "../folder/folder.service";

inventory.interceptors.request.use(setTokenInterceptor);
inventory.interceptors.response.use((response) => response, handleAuthErrors);

export const getInventoriesService = async (
  querys?: query[] | undefined
): Promise<docsInventory> => {
  try {
    const query = queryString(
      querys ?? [
        { name: "page", value: 1 },
        { name: "limit", value: 20 },
      ]
    );
    const res = await inventory.get(`/inventories?${query}`);
    return res.data.inventory;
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

export const editInventoryService = async (
  data: editInventoryProps,
  inventory_id: string
): Promise<resInventoryCud> => {
  const res = await inventory.put(`/inventory/${inventory_id}`, data);
  return res.data;
};

export const deleteInventoryService = async (
  inventory_id: string
): Promise<resDeleteInventory> => {
  const res = await inventory.delete(`/inventory/${inventory_id}`);
  return res.data;
};

export const deleteInventoryContentService = async (
  inventory_id: string
): Promise<resDeleteInventoryContent> => {
  const res = await Promise.all([
    deleteInventoryService(inventory_id),
    deleteInventoryFolderService(inventory_id),
  ]);
  const inventory_name = res[0].inventory.name;
  const folders_count = res[1].folders.deletedCount;
  const products_count = 0;
  const message = `${inventory_name} with ${folders_count} folders and ${products_count} products has been successfully deleted`;

  const data = {
    message,
    code: 200,
    data: {
      inventory: res[0].inventory,
      folders: res[1].folders,
    },
  };
  return data;
};
