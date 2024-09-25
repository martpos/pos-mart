import { setTokenInterceptor } from '@/interceptors';
import {
  CreateFolder,
  UpdateFolder,
  resDeleteFolder,
  resDeleteInventoryFolder,
  resFolderCud,
  resSearchInventoryFolders,
  returnFolder,
  returnFolders,
} from '@/models';
import { query, queryString } from '@/utilities';
import { folderInstance as folder } from './folder.instance';
import { deleteManyBasicProductsFromAnFolderService } from '@/services/basic-product';
import { cache } from 'react';

folder.interceptors.request.use(setTokenInterceptor);

export const getInventoryFoldersService = async (
  inventory_id: string,
  querys?: query[] | undefined,
): Promise<returnFolders | undefined> => {
  try {
    const query = queryString(
      querys ?? [
        { name: 'page', value: 1 },
        { name: 'limit', value: 100 },
      ],
    );
    const url = `/inventoryFolders/${inventory_id}${query}`;
    const res = await folder.get(url);
    return res.data;
  } catch (error: any) {
    return error.response?.data;
  }
};

export const getAFolderService = cache(async (folder_id: string): Promise<returnFolder> => {
  try {
    const res = await folder.get(`/${folder_id}`);
    return res?.data;
  } catch (error: any) {
    return error.response?.data;
  }
});

export const searchInventoryFoldersService = async (
  inventory_id: string,
  search: string,
): Promise<resSearchInventoryFolders> => {
  const query = queryString([{ name: 'search', value: search }]);
  const url = `/searchInventoryFolders/${inventory_id}${query}`;
  const res = await folder.get(url);
  return res.data;
};

export const createFolderService = async (data: CreateFolder): Promise<resFolderCud> => {
  const res = await folder.post('', data);
  return res.data;
};

export const updateFolderService = async (data: UpdateFolder): Promise<resFolderCud> => {
  try {
    const res = await folder.put('', data);
    console.log(res);
    return res?.data;
  } catch (error: any) {
    return error.response?.data;
  }
};

export const deleteFolderService = async (folder_id: string): Promise<resDeleteFolder> => {
  await deleteManyBasicProductsFromAnFolderService(folder_id);
  const res = await folder.delete(`/${folder_id}`);
  return res.data;
};

export const deleteInventoryFolderService = async (inventory_id: string): Promise<resDeleteInventoryFolder> => {
  const res = await folder.delete(`/inventoryFolder/${inventory_id}`);
  return res.data;
};
