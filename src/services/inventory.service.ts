import { craeteAddaptedInventory, craeteAddaptedInventoryPagination } from '@/adapters';
import {
  CreateInventory,
  EntityResponseInventory,
  EntityResponseInventoryPagination,
  ResponseInventory,
  ResponseInventoryPagination,
  UpdateInventory,
} from '@/models/services';
import { toast } from 'sonner';
import { instanceGateway } from './instances';

export const createInventoryService = async (
  data: CreateInventory,
  callback?: (data: ResponseInventory) => void,
) => {
  toast.promise(instanceGateway.post<EntityResponseInventory>('/inv/inventory', data), {
    loading: 'Creating Inventory...',
    error: (err) => {
      if (callback) {
        callback({
          code: err.response?.data?.code || 500,
          message: err.response?.data?.message || 'Server error',
          is_error: true,
        });
      }
      return err.response?.data?.message || 'Error creating Inventory';
    },
    success: (res) => {
      if (callback) {
        callback({
          code: res.data.code,
          message: res.data.message,
          is_error: false,
          data: { document: craeteAddaptedInventory(res.data.inventory) },
        });
      }
      return res.data.message;
    },
  });
};

export const getInventoryService = async (inventory_id: string): Promise<ResponseInventory> => {
  try {
    const res = await instanceGateway.get<EntityResponseInventory>(
      `/inv/inventory/i/${inventory_id}`,
    );
    return {
      code: res.data.code,
      message: res.data.message,
      is_error: false,
      data: { document: craeteAddaptedInventory(res.data.inventory) },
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

export const getInventoriesService = async (): Promise<ResponseInventoryPagination> => {
  try {
    const res = await instanceGateway.get<EntityResponseInventoryPagination>(
      `/inv/inventory/inventories`,
    );
    return {
      code: res.data.code,
      message: res.data.message,
      is_error: false,
      data: { pagination: craeteAddaptedInventoryPagination(res.data.inventory) },
    };
  } catch (error: any) {
    return {
      code: error.response?.data?.code || 500,
      message: error.response?.data?.message || 'Server error',
      is_error: true,
    };
  }
};

export const updateInventoryService = async (
  data: UpdateInventory,
  inventory_id: string,
  callback?: (data: ResponseInventory) => void,
): Promise<void> => {
  toast.promise(
    instanceGateway.put<EntityResponseInventory>(`/inv/inventory/${inventory_id}`, data),
    {
      loading: 'Updating Inventory...',
      success(res) {
        if (callback) {
          callback({
            code: res.data.code,
            message: res.data.message,
            is_error: false,
            data: { document: craeteAddaptedInventory(res.data.inventory) },
          });
        }
        return res.data.message;
      },
      error(err) {
        if (callback) {
          callback({
            code: err.response?.data?.code || 500,
            message: err.response?.data?.message || 'Server error',
            is_error: true,
          });
        }
        return err.response.data.message;
      },
    },
  );
};

export const deleteInventoryService = async (
  inventory_id: string,
  callback?: (data: ResponseInventory) => void,
): Promise<void> => {
  toast.promise(instanceGateway.delete<EntityResponseInventory>(`/inv/inventory/${inventory_id}`), {
    loading: 'Deleting Inventory...',
    success(res) {
      if (callback) {
        callback({
          code: res.data.code,
          message: res.data.message,
          is_error: false,
          data: { document: craeteAddaptedInventory(res.data.inventory) },
        });
      }
      return res.data.message;
    },
    error(err) {
      if (callback) {
        callback({
          code: err.response?.data?.code || 500,
          message: err.response?.data?.message || 'Server error',
          is_error: true,
        });
      }
      return err.response.data.message;
    },
  });
};
