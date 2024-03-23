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
export interface ProductEdit {
  name: string;
  description: string;
  code: string;
  quantity: number;
  initial_cost: number;
  base_price: number;
  taxes: string;
  final_price: number;
  category: string;
  product_id: string;
}
interface getFolderProducts {
  folder_id: string;
  create_by: string;
  paginate?: {
    page?: number | string | undefined | null;
  };
}
interface getProducts {
  create_by: string;
  paginate?: {
    page?: number | string | undefined | null;
  };
}
interface getAProduct {
  product_id: string;
  create_by: string;
}
interface getInventoryProducts {
  create_by: string;
  inventory_id: string;
}
interface searchFolderProducts {
  create_by: string;
  folder_id: string;
  query: string;
}
interface searchInventoryProducts {
  create_by: string;
  inventory_id: string;
  query: string;
}
interface searchProducts {
  create_by: string;
  query: string;
}
interface deleteFolderProduct {
  folder_id: string;
  create_by: string;
}
interface deleteInventoryProduct {
  inventory_id: string;
  create_by: string;
}

export const getProducts = async ({ create_by, paginate }: getProducts) => {
  return (
    await pos.get(`/product/get/products/${create_by}?page=${paginate?.page}`)
  ).data;
};
export const getAProduct = async ({ create_by, product_id }: getAProduct) => {
  return await pos.get(`/product/get/aProduct/${create_by}/${product_id}`);
};
export const getFolderProducts = async ({
  create_by,
  folder_id,
  paginate,
}: getFolderProducts) => {
  return (
    await pos.get(
      `/product/get/folderProducts/${create_by}/${folder_id}?page=${paginate?.page}`
    )
  ).data;
};
export const getInventoryProducts = async ({
  create_by,
  inventory_id,
}: getInventoryProducts) => {
  return (
    await pos.get(`/product/get/inventoryProducts/${create_by}/${inventory_id}`)
  ).data;
};
export const searchFolderProducts = async ({
  create_by,
  folder_id,
  query,
}: searchFolderProducts) => {
  return await pos.get(
    `/product/search/folderProducts/${create_by}/${folder_id}?search=${query}`
  );
};
export const searchInventoryProducts = async ({
  create_by,
  inventory_id,
  query,
}: searchInventoryProducts) => {
  return await pos.get(
    `/product/search/inventoryProducts/${create_by}/${inventory_id}?search=${query}`
  );
};
export const searchProducts = async ({ create_by, query }: searchProducts) => {
  return await pos.get(
    `/product/search/products/${create_by}/?search=${query}`
  );
};
export const createProduct = async (data: Product) => {
  return await pos.post("/product/createProduct", data);
};
export const getProductsFromInventories = async (data: {
  data: {
    inventory_id: string | undefined;
  }[];
}) => {
  return (await pos.post("/product/getProductsFromInventories", data)).data;
};
export const updateProduct = async (data: ProductEdit) => {
  return await pos.put("/product/updateProduct", data);
};
export const deleteProduct = async (product_id: string) => {
  return await pos.delete(`/product/product/${product_id}`);
};
export const deleteFolderProduct = async ({
  create_by,
  folder_id,
}: deleteFolderProduct) => {
  return await pos.delete(`/product/folderProducts/${create_by}/${folder_id}`);
};
export const deleteInventoryProduct = async ({
  create_by,
  inventory_id,
}: deleteInventoryProduct) => {
  return await pos.delete(
    `/product/inventoryProducts/${create_by}/${inventory_id}`
  );
};
