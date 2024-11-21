import { instanceGateway } from './instances';

const BASE_URL = '/inv/folder';

export const getInventoryFoldersService = async (inventory_id: string): Promise<void> => {
  try {
    await instanceGateway.get(`${BASE_URL}/inventoryFolders/${inventory_id}`);
  } catch (error) {
    console.log(error);
  }
};
export const getFolderService = async (): Promise<void> => {};
export const createFolderService = async (): Promise<void> => {};
export const deleteFolderService = async (): Promise<void> => {};
export const updateFolderService = async (): Promise<void> => {};
