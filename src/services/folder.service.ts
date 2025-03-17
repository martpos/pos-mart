import {
  CreateFolder,
  EntityResponseFolder,
  EntityResponseFolderPagination,
  ResponseFolder,
  ResponseFolderPagination,
  UpdateFolder,
} from '@/models/services';
import { instanceGateway } from './instances';
import { craeteAddaptedFolder, craeteAddaptedFolderPagination } from '@/adapters';
import { toast } from 'sonner';
import { AxiosError } from 'axios';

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

export const getFolderService = async (folder_id: string): Promise<ResponseFolder> => {
  try {
    const res = await instanceGateway.get<EntityResponseFolder>(`${BASE_URL}/${folder_id}`);
    return {
      code: res.data.code,
      message: res.data.message,
      is_error: false,
      data: {
        document: craeteAddaptedFolder(res.data.folder),
      },
    };
  } catch (error) {
    if (error instanceof AxiosError) {
      return {
        code: error.response?.data.code || 500,
        message: error.response?.data?.message || 'Server error ',
        is_error: true,
        data: undefined,
      };
    }
    return {
      code: 500,
      message: 'Server error on get folder',
      is_error: true,
      data: undefined,
    };
  }
};

export const createFolderService = (
  data: CreateFolder,
  callback?: (res: ResponseFolder) => void,
) => {
  toast.promise(instanceGateway.post<EntityResponseFolder>(`${BASE_URL}`, data), {
    loading: 'Creating folder...',
    success(res) {
      if (callback) {
        callback({
          code: res.data.code,
          message: res.data.message,
          is_error: false,
          data: {
            document: craeteAddaptedFolder(res.data.folder),
          },
        });
      }
      return res.data.message;
    },
    error(err) {
      if (callback) {
        callback({
          code: err.response.data.code,
          message: err.response.data.message,
          is_error: true,
          data: undefined,
        });
      }
      return err.response.data.message;
    },
  });
};

export const deleteFolderService = async (
  folder_id: string,
  callback: (res: ResponseFolder) => void,
) => {
  toast.promise(instanceGateway.delete(`${BASE_URL}/${folder_id}`), {
    loading: 'Deleting folder...',
    success(res) {
      if (callback) {
        callback({
          code: res.data.code,
          message: res.data.message,
          is_error: false,
          data: {
            document: craeteAddaptedFolder(res.data.folder),
          },
        });
      }
      return res.data.message;
    },
    error(err) {
      if (callback) {
        callback({
          code: err.response.data.code,
          message: err.response.data.message,
          is_error: true,
          data: undefined,
        });
      }
      return err.response.data.message;
    },
  });
};
export const updateFolderService = async (
  data: UpdateFolder,
  callback?: (res: ResponseFolder) => void,
) => {
  toast.promise(instanceGateway.put<EntityResponseFolder>(`${BASE_URL}`, data), {
    loading: 'Updating folder...',
    success(res) {
      if (callback) {
        callback({
          code: res.data.code,
          message: res.data.message,
          is_error: false,
          data: {
            document: craeteAddaptedFolder(res.data.folder),
          },
        });
      }
      return res.data.message;
    },
    error(err) {
      if (callback) {
        callback({
          code: err.response.data.code,
          message: err.response.data.message,
          is_error: true,
          data: undefined,
        });
      }
      return err.response.data.message;
    },
  });
};
