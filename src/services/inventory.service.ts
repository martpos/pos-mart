import { craeteAddaptedInventory, craeteAddaptedInventoryPagination } from '@/adapters';
import {
  CreateInventory,
  EntityResponseInventory,
  EntityResponseInventoryPagination,
  ResponseInventory,
  ResponseInventoryPagination,
  UpdateInventory,
} from '@/models/services';
import { Cookies } from '@/utilities';
import { toast } from 'sonner';
import { instanceGateway } from './instances';

const TOKEN_COOKIE_NAME = '_Secure-mart-auth.session.token';

export async function AxiosAuthorizeTokenInterceptor() {
  const { get } = await Cookies();
  const token = get(TOKEN_COOKIE_NAME)?.value;

  instanceGateway.interceptors.request.use((config) => {
    if (token) {
      config.headers.Authorization = token;
    }

    console.log(config);

    return config;
  });
}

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
  const res = await instanceGateway.get<EntityResponseInventory>(
    `/inv/inventory/i/${inventory_id}`,
  );
  return {
    code: res.data.code,
    message: res.data.message,
    is_error: false,
    data: { document: craeteAddaptedInventory(res.data.inventory) },
  };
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
): Promise<ResponseInventory> => {
  const res = await instanceGateway.put<EntityResponseInventory>(
    `/inv/inventory/${inventory_id}`,
    data,
  );
  return {
    code: res.data.code,
    message: res.data.message,
    is_error: false,
    data: { document: craeteAddaptedInventory(res.data.inventory) },
  };
};

export const deleteInventoryService = async (inventory_id: string): Promise<ResponseInventory> => {
  const res = await instanceGateway.delete<EntityResponseInventory>(
    `/inv/inventory/${inventory_id}`,
  );
  return {
    code: res.data.code,
    message: res.data.message,
    is_error: false,
    data: { document: craeteAddaptedInventory(res.data.inventory) },
  };
};
