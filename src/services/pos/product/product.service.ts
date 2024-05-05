import { productInstance as product } from "./product.instance";
import {
  createProduct,
  resCreatedProduct,
  resFolderProducts,
  resInventoryProducts,
} from "@/models";
import { setTokenInterceptor } from "@/interceptors";
import { handleAuthErrors } from "@/interceptors/handle-auth-errors";
import { query, queryString } from "@/utilities";

product.interceptors.request.use(setTokenInterceptor);
product.interceptors.response.use((response) => response, handleAuthErrors);

const defaultQuery = [
  { name: "page", value: 1 },
  { name: "limit", value: 20 },
];

export const getInventoryProductsService = async (
  inventory_id: string,
  querys?: query[] | undefined
): Promise<resInventoryProducts> => {
  const query = queryString(querys ?? defaultQuery);
  const res = await product.get(`/inventoryProducts/${inventory_id}?${query}`);
  return res.data;
};

export const getFolderProductsService = async (
  folder_id: string,
  querys?: query[] | undefined
): Promise<resFolderProducts> => {
  const query = queryString(querys ?? defaultQuery);
  const res = await product.get(`/folderProducts/${folder_id}?${query}`);
  return res.data;
};

export const createProductService = async (
  data: createProduct
): Promise<resCreatedProduct> => {
  const res = await product.post("/product", data);
  return res.data;
};
