import { pos } from "@/endpoint/config";
import { TypeCreateInventoryEndpoint, TypeUpdateInventory } from "@/types";

interface getInventories {
  create_by: string;
  paginate?: {
    page?: number | string | undefined | null;
  };
}
interface getAInventory {
  inventory_id: string;
  create_by: string;
}
interface searchInventories {
  create_by: string;
  query: string;
}

export const getInventories = async ({
  create_by,
  paginate,
}: getInventories) => {
  const res = await pos.get(
    `/inventory/get/inventories/${create_by}?page=${paginate?.page}`
  );
  return res.data;
};
export const getAInventory = async ({
  create_by,
  inventory_id,
}: getAInventory) => {
  return (
    await pos.get(`/inventory/get/aInventory/${create_by}/${inventory_id}`)
  ).data;
};
export const searchInventories = async ({
  create_by,
  query,
}: searchInventories) => {
  return await pos.get(
    `/inventory/search/inventories/${create_by}?search=${query}`
  );
};
export const createInventory = async (data: TypeCreateInventoryEndpoint) => {
  return await pos.post("/inventory/createInventory", data);
};
export const updateInventory = async (data: TypeUpdateInventory) => {
  return await pos.put("/inventory/updateInventory", data);
};
export const deleteInventory = async (inventory_id: string) => {
  return await pos.delete(`/inventory/deleteInventory/${inventory_id}`);
};
