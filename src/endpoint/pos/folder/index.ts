import { pos } from "@/endpoint/config";

interface getInventoryFolders {
  inventory_id: string;
  create_by: string;
  paginate?: {
    page?: number | string | undefined | null;
  };
}
interface Folder {
  name: string;
  description: string;
  inventory_id: string;
  create_by: string;
}
interface getAFolder {
  folder_id: string;
  create_by: string;
}
interface updateFolder {
  name: string;
  description: string;
  folder_id: string;
}
interface searchInventoryFolders {
  create_by: string;
  inventory_id: string;
  query: string;
}
interface searchFolders {
  create_by: string;
  query: string;
}
interface deleteInventoryFolder {
  create_by: string;
  inventory_id: string;
}

export const getFolders = async (create_by: string) => {
  return (await pos.get(`/folder/get/folders/${create_by}`)).data;
};
export const getAFolder = async ({ create_by, folder_id }: getAFolder) => {
  return (await pos.get(`/folder/get/Afolder/${create_by}/${folder_id}`)).data;
};
export const getInventoryFolders = async ({
  create_by,
  inventory_id,
  paginate,
}: getInventoryFolders) => {
  return (
    await pos.get(
      `/folder/get/inventoryFolders/${create_by}/${inventory_id}?page=${paginate?.page}`
    )
  ).data;
};
export const searchInventoryFolders = async ({
  create_by,
  inventory_id,
  query,
}: searchInventoryFolders) => {
  return await pos.get(
    `/folder/search/inventoryFolders/${create_by}/${inventory_id}?search=${query}`
  );
};
export const searchFolders = async ({ create_by, query }: searchFolders) => {
  return await pos.get(`/folder/search/folders/${create_by}?search=${query}`);
};
export const createFolder = async (data: Folder) => {
  return await pos.post("/folder/createFolder", data);
};
export const updateFolder = async (data: updateFolder) => {
  return await pos.put("/folder/updateFolder", data);
};
export const deleteFolder = async (folder_id: string) => {
  return await pos.delete(`/folder/folder/${folder_id}`);
};
export const deleteInventoryFolder = async ({
  create_by,
  inventory_id,
}: deleteInventoryFolder) => {
  return await pos.delete(
    `/folder/inventoryFolder/${create_by}/${inventory_id}`
  );
};
