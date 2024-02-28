import { pos } from "@/endpoint/config";
import { TypeCreateInventoryEndpoint, TypeUpdateInventory } from "@/types";

interface IDS {
  create_by: string;
  paginate?: {
    page?: number | string | undefined | null;
  };
}

export const findAllInventories = async (data: IDS) => {
  return await pos.post(`/inventory/alls/${data.paginate?.page}`, data);
};

export const findIdInventory = async (
  inventory_id: string,
  create_by: string
) => {
  return await pos.get(`/inventory/get/${inventory_id}/${create_by}`);
};

export const searchInventoryQ = async (create_by: string, query: string) => {
  return await pos.get(`/inventory/search/${create_by}?search=${query}`);
};

export const createInventory = async (data: TypeCreateInventoryEndpoint) => {
  return await pos.post("/inventory", data);
};

export const updateInventory = async (data: TypeUpdateInventory) => {
  return await pos.put("/inventory", data);
};

export const deleteInventory = async (id: string) => {
  return await pos.delete(`/inventory/${id}`);
};
