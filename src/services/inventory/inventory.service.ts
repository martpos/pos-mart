import { setTokenInterceptor } from '@/interceptors';
import { handleAuthErrors } from '@/interceptors/handle-auth-errors';
import {
  inventory as InventoryType,
  createInventoryProps,
  editInventoryProps,
  getAInventoryReturn,
  GetInventoriesResponse,
  resDeleteInventory,
  resDeleteInventoryContentService,
  resDeleteInventoryService,
  resInventoryCud,
  GetMultipleInventoriesResponse,
} from '@/models';
import { deleteManyBasicProductsFromAnInventoryService } from '@/services/basic-product';
import { query, queryString } from '@/utilities';
import { deleteInventoryFolderService } from '../folder/folder.service';
import { inventoryInstance as inventory } from './inventory.instance';
import { removeAssingInventoryFromAllCashRegister } from '../cash-register';
import { cache } from 'react';

inventory.interceptors.request.use(setTokenInterceptor);
inventory.interceptors.response.use((response) => response, handleAuthErrors);

export const searchInventories = async (search: string): Promise<InventoryType[]> => {
  const query = queryString([{ name: 'search', value: search }]);
  try {
    const res = await inventory.get(`/searchInventories${query}`);
    return res.data;
  } catch (error: any) {
    console.log(error);
    return {
      ...error.response?.data,
      error: true,
    };
  }
};

export const getInventoriesService = cache(async (querys?: query[] | undefined): Promise<GetInventoriesResponse> => {
  try {
    const query = queryString(
      querys ?? [
        { name: 'page', value: 1 },
        { name: 'limit', value: 20 },
      ],
    );
    const res = await inventory.get(`/inventories${query}`);
    return res.data;
  } catch (error: any) {
    console.log(error);
    return {
      ...error.response?.data,
      error: true,
    };
  }
});

export const getMultipleInventories = async (ids: string[]): Promise<GetMultipleInventoriesResponse> => {
  try {
    const res = await inventory.post(`/getMultipleInventories`, { ids });
    return res.data;
  } catch (error: any) {
    return error?.response?.data;
  }
};

export const getAInventoryService = async (id: string): Promise<getAInventoryReturn> => {
  try {
    const res = await inventory.get(`/i/${id}`);
    return res.data;
  } catch (error: any) {
    return error.response?.data;
  }
};

export const createInventoryService = async (create: createInventoryProps): Promise<resInventoryCud> => {
  try {
    const res = await inventory.post('/', create);
    return res.data;
  } catch (error: any) {
    return error.response?.data;
  }
};

export const editInventoryService = async (
  data: editInventoryProps,
  inventory_id: string,
): Promise<resInventoryCud> => {
  const res = await inventory.put(`/${inventory_id}`, data);
  return res.data;
};

export const deleteInventory = async (inventory_id: string): Promise<resDeleteInventory> => {
  const res = await inventory.delete(`/${inventory_id}`);
  return res.data;
};

export const deleteInventoryContentService = async (
  inventory_id: string,
): Promise<resDeleteInventoryContentService> => {
  const res = await Promise.all([
    deleteInventoryFolderService(inventory_id),
    deleteManyBasicProductsFromAnInventoryService(inventory_id),
  ]);
  const folders_count = res[0].folders.deletedCount;
  const products_count = res[1].products.deletedCount ?? 0;
  const message = `${folders_count} folders and ${products_count} products has been successfully deleted`;

  const data = {
    message,
    code: 200,
    data: {
      folders: res[0].folders,
    },
  };
  return data;
};
export const deleteInventoryService = async (inventory_id: string): Promise<resDeleteInventoryService> => {
  const res = await Promise.all([
    removeAssingInventoryFromAllCashRegister(inventory_id),
    deleteInventory(inventory_id),
    deleteInventoryFolderService(inventory_id),
    deleteManyBasicProductsFromAnInventoryService(inventory_id),
  ]);
  const inventory_name = res[1].inventory.name;
  const folders_count = res[2].folders.deletedCount;
  const products_count = res[3].products.deletedCount ?? 0;
  const message = `${inventory_name} with ${folders_count} folders and ${products_count} products has been successfully deleted`;

  const data = {
    message,
    code: 200,
    data: {
      inventory: res[1].inventory,
      folders: res[2].folders,
    },
  };
  return data;
};
