import { EntityResponseFolderPagination, ResponseFolderPagination } from '@/models/services';
import { instanceGateway } from './instances';
import { craeteAddaptedFolderPagination } from '@/adapters';

const BASE_URL = '/inv/folder';

export const getInventoryFoldersService = async (
  inventory_id: string,
): Promise<ResponseFolderPagination> => {
  try {
    const res = await instanceGateway.get<EntityResponseFolderPagination>(
      `${BASE_URL}/inventoryFolders/${inventory_id}`,
    );
    return {
      code: res.data.code,
      message: res.data.message,
      is_error: false,
      data: { pagination: craeteAddaptedFolderPagination(res.data.folders) },
    };
  } catch (error: any) {
    return {
      code: error.response?.data?.code || 500,
      message: error.response?.data?.message || 'Server error',
      is_error: true,
      data: undefined,
    };
  }
};
export const getFolderService = async (): Promise<void> => {};
export const createFolderService = async (): Promise<void> => {};
export const deleteFolderService = async (): Promise<void> => {};
export const updateFolderService = async (): Promise<void> => {};
