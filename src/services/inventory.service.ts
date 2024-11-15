import { AxiosAuthorizeTokenInterceptor } from '@/interceptors';
import { instanceGateway as axios } from './instances';
import {
  CreateInventory,
  EntityResponseInventory,
  EntityResponseInventoryPagination,
  ResponseInventory,
  ResponseInventoryPagination,
  UpdateInventory,
} from '@/models/services';
import { craeteAddaptedInventory, craeteAddaptedInventoryPagination } from '@/adapters';
import { toast } from 'sonner';

AxiosAuthorizeTokenInterceptor(axios);

export const createInventoryService = async (
  data: CreateInventory,
  callback?: (data: ResponseInventory) => void,
) => {
  toast.promise(axios.post<EntityResponseInventory>('/inv/inventory', data), {
    loading: 'Creating Inventory...',
    error: (err) => {
      if (callback) {
        callback({
          code: err.response?.data?.code || 500,
          message: err.response?.data?.message || 'Server error',
          is_error: true,
          data: {
            document: null,
          },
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
  const res = await axios.get<EntityResponseInventory>(`/inv/inventory/i/${inventory_id}`);
  return {
    code: res.data.code,
    message: res.data.message,
    is_error: false,
    data: { document: craeteAddaptedInventory(res.data.inventory) },
  };
};

export const getInventoriesService = async (): Promise<ResponseInventoryPagination> => {
  const res = await axios.get<EntityResponseInventoryPagination>(`/inv/inventory/inventories`);
  return {
    code: res.data.code,
    message: res.data.message,
    is_error: false,
    data: { pagination: craeteAddaptedInventoryPagination(res.data.inventory) },
  };
};

export const updateInventoryService = async (
  data: UpdateInventory,
  inventory_id: string,
): Promise<ResponseInventory> => {
  const res = await axios.put<EntityResponseInventory>(`/inv/inventory/${inventory_id}`, data);
  return {
    code: res.data.code,
    message: res.data.message,
    is_error: false,
    data: { document: craeteAddaptedInventory(res.data.inventory) },
  };
};

export const deleteInventoryService = async (inventory_id: string): Promise<ResponseInventory> => {
  const res = await axios.delete<EntityResponseInventory>(`/inv/inventory/${inventory_id}`);
  return {
    code: res.data.code,
    message: res.data.message,
    is_error: false,
    data: { document: craeteAddaptedInventory(res.data.inventory) },
  };
};
