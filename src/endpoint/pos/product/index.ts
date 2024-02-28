import { pos } from "@/endpoint/config";

export interface Product {
  name: string;
  description: string;
  code: string;
  quantity: number;
  initial_cost: number;
  base_price: number;
  taxes: string;
  final_price: number;
  category: string;
  inventory_id: string;
  folder_id: string;
  create_by: string;
}

interface TypeFolderProducts {
  folder_uuid: string;
  create_by: string;
  paginate?: {
    page?: number | string | undefined | null;
  };
}

export const searchFolderProducts = async (data: TypeFolderProducts) => {
  return await pos.post(
    `/product/search/folderProducts/${data.paginate?.page}`,
    data
  );
};

export const searchInventoryProducts = async (data: {
  create_by: string;
  inventory_id: string;
}) => {
  return await pos.post("/product/search/inventoryProducts/1", data);
};

export const searchAllProducts = async (data: { create_by: string }) => {
  return await pos.post("/product/search/allProducts/1", data);
};

export const searchProductQ = async (
  create_by: string,
  folder_id: string,
  query: string
) => {
  return await pos.get(
    `/product/search/q/${create_by}/${folder_id}?search=${query}`
  );
};

export const createProduct = async (data: Product) => {
  return await pos.post("/product", data);
};

export const updateProduct = async (data: Product) => {
  return await pos.put("/product", data);
};

export const deleteFolderProduct = async (creds: {
  folder_uuid: string;
  create_by: string;
}) => {
  return await pos.post(`/product/deleteFolderProduct`, creds);
};

export const deleteInventoryProduct = async (creds: {
  inventory_id: string;
  create_by: string;
}) => {
  return await pos.post(`/product/deleteInventoryProduct`, creds);
};

export const deleteProduct = async (product_uuid: string) => {
  return await pos.delete(`/product/${product_uuid}`);
};
