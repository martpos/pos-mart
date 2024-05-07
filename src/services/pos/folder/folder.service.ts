import { folderInstance as folder } from "./folder.instance";
import { setTokenInterceptor } from "@/interceptors";
import {
  CreateFolder,
  resFolderCud,
  returnFolders,
  returnFolder,
  resDeleteInventory,
  resDeleteInventoryFolder,
  resSearchInventoryFolders,
} from "@/models";
import { query, queryString } from "@/utilities";

folder.interceptors.request.use(setTokenInterceptor);

const defaultQuery: query[] = [
  { name: "page", value: 1 },
  { name: "limit", value: 20 },
];

export const getInventoryFoldersService = async (
  inventory_id: string,
  querys?: query[] | undefined
): Promise<returnFolders | undefined> => {
  try {
    const query = queryString(querys ?? defaultQuery);
    const url = `/inventoryFolders/${inventory_id}?${query}`;
    const res = await folder.get(url);
    return res.data;
  } catch (error: any) {
    return error.response?.data;
  }
};

export const getAFolder = async (folder_id: string): Promise<returnFolder> => {
  try {
    const res = await folder.get(`/folder/${folder_id}`);
    return res.data;
  } catch (error: any) {
    return error.response.data;
  }
};

export const searchInventoryFoldersService = async (
  inventory_id: string,
  querys?: query[] | undefined
): Promise<resSearchInventoryFolders> => {
  const query = queryString(querys ?? [{ name: "search", value: "" }]);
  const url = `/searchInventoryFolders/${inventory_id}?${query}`;
  const res = await folder.get(url);
  return res.data;
};

export const createFolderService = async (
  data: CreateFolder
): Promise<resFolderCud> => {
  try {
    const res = await folder.post("/folder", data);
    return res.data;
  } catch (error: any) {
    return error.responses.data;
  }
};

export const deleteInventoryFolderService = async (
  inventory_id: string
): Promise<resDeleteInventoryFolder> => {
  const res = await folder.delete(`/inventoryFolder/${inventory_id}`);
  return res.data;
};
