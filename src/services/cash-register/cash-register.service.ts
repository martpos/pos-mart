import cashRegister from './cash-register.instance';
import { setTokenInterceptor } from '@/interceptors';
import { handleAuthErrors } from '@/interceptors/handle-auth-errors';
import { toast } from 'sonner';
import { cache } from 'react';

cashRegister.interceptors.request.use(setTokenInterceptor);
cashRegister.interceptors.response.use((response) => response, handleAuthErrors);

export const getCashRegistersService = async () => {
  try {
    const res = await cashRegister.get('/');
    return res.data;
  } catch (error: any) {
    return error?.response?.data;
  }
};

export const getACashRegisterService = cache(async (uuid: string) => {
  try {
    const res = await cashRegister.get(`/${uuid}`);
    return res.data;
  } catch (error: any) {
    return error?.response?.data;
  }
});

export const UpdateCashRegisterService = async (uuid: string, name: string) => {
  try {
    const res = await cashRegister.put(`/edit/${uuid}`, { name });
    console.log(res.data);
    toast.success(res.data?.message);
    return res?.data;
  } catch (error: any) {
    toast.error(error?.response?.data?.message);
    return error?.response?.data;
  }
};

export const AssignedInventoryCashRegisterService = async (uuid: string, inventory_id: string) => {
  try {
    const res = await cashRegister.put(`/assignedInventory/${uuid}`, { inventory_id });
    toast.success(res.data?.message);
    return res?.data;
  } catch (error: any) {
    toast.error(error?.response?.data?.message);
    return error?.response?.data;
  }
};

export const DeleteAssignedInventoryCashRegisterService = async (
  uuid: string,
  inventory_id: string,
) => {
  try {
    const res = await cashRegister.put(`/deleteAssignedInventory/${uuid}`, { inventory_id });
    toast.success(res.data?.message);
    return res?.data;
  } catch (error: any) {
    toast.error(error?.response?.data?.message);
    return error?.response?.data;
  }
};

export const removeAssingInventoryFromAllCashRegister = async (inventory_id: string) => {
  try {
    const res = await cashRegister.put(`/removeAssingInventoryFromAllCashRegister`, {
      inventory_id,
    });
    return res?.data;
  } catch (error: any) {
    return error?.response?.data;
  }
};

export const DeleteCashRegisterService = async (uuid: string) => {
  try {
    const res = await cashRegister.delete(`/${uuid}`);
    toast.success(res.data?.message);
    return res.data;
  } catch (error: any) {
    toast.error(error?.response?.data?.message);
    return error?.response?.data;
  }
};

export const createCashRegistersService = async (name: string) => {
  try {
    const res = await cashRegister.post('/', {
      name: name,
    });
    toast.success(res.data?.message);
    return res.data;
  } catch (error: any) {
    toast.error(error?.response?.data?.message);
    return error?.response?.data;
  }
};
