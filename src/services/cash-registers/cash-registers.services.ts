import { handleAuthErrors, setTokenInterceptor } from '@/interceptors';
import instance from './cash-registers.instance';
import {
  CashRegistersDocumentResponse,
  CashRegistersPaginationResponse,
  CashRegistersUpdatedManyDocumentResponse,
  OperationCreateCashRegisters,
  OperationUpdateCashRegisters,
  OptionsDocumentResponse,
  OptionsPaginationResponse,
} from '@/models';
import { queryString } from '@/utilities';
import { toast } from 'sonner';

instance.interceptors.request.use(setTokenInterceptor);
instance.interceptors.response.use((response) => response, handleAuthErrors);

export const getCashRegistersService = async (
  options?: OptionsPaginationResponse,
): Promise<CashRegistersPaginationResponse> => {
  const query = queryString([
    { name: 'select', value: options?.select?.join(',') || undefined },
    { name: 'lang', value: options?.language || 'en' },
    { name: 'response_type', value: options?.response_type || undefined },
    { name: 'search', value: options?.search || undefined },
    { name: 'sort', value: options?.sort || undefined },
    { name: 'limit', value: options?.limit || undefined },
    { name: 'page', value: options?.page || undefined },
  ]);
  try {
    const res = await instance.get<CashRegistersPaginationResponse>(`/${query}`);
    return res?.data;
  } catch (error: any) {
    return error?.response?.data;
  }
};

export const getACashRegisterService = async (
  cash_register_id: string,
  options?: OptionsDocumentResponse,
): Promise<CashRegistersDocumentResponse> => {
  const query = queryString([
    { name: 'select', value: options?.select?.join(',') || undefined },
    { name: 'lang', value: options?.language || 'en' },
    { name: 'response_type', value: options?.response_type || undefined },
  ]);
  try {
    const res = await instance.get<CashRegistersDocumentResponse>(`/${cash_register_id}${query}`);
    return res?.data;
  } catch (error: any) {
    return error?.response?.data;
  }
};

export const assingInventoryCashRegisterService = async (
  inventory_id: string,
  cash_register_id: string,
  options?: OptionsDocumentResponse,
  callback?: (data: CashRegistersDocumentResponse) => void,
) => {
  const query = queryString([
    { name: 'select', value: options?.select?.join(',') || undefined },
    { name: 'lang', value: options?.language || 'en' },
    { name: 'response_type', value: options?.response_type || undefined },
  ]);
  toast.promise(
    instance.put<CashRegistersDocumentResponse>(`/assing-inventory/${cash_register_id}${query}`, {
      inventory_id,
    }),
    {
      loading: 'Assigning inventory...',
      success: (res) => {
        callback && callback(res.data);
        return res.data.message;
      },
      error: (err) => {
        callback && callback(err.response?.data);
        return err.response?.data?.message;
      },
    },
  );
};

export const removeAssingInventoryCashRegisterService = async (
  inventory_id: string,
  cash_register_id: string,
  options?: OptionsDocumentResponse,
  callback?: (data: CashRegistersDocumentResponse) => void,
) => {
  const query = queryString([
    { name: 'select', value: options?.select?.join(',') || undefined },
    { name: 'lang', value: options?.language || 'en' },
    { name: 'response_type', value: options?.response_type || undefined },
  ]);
  toast.promise(
    instance.put<CashRegistersDocumentResponse>(
      `/remove-assign-inventory/${cash_register_id}${query}`,
      {
        inventory_id,
      },
    ),
    {
      loading: 'Removing inventory...',
      success: (res) => {
        callback && callback(res.data);
        return res.data.message;
      },
      error: (err) => {
        callback && callback(err.response?.data);
        return err.response?.data?.message;
      },
    },
  );
};

export const removeAssingInventoryFromAllCashRegistersService = async (
  inventory_id: string,
  options?: OptionsDocumentResponse,
): Promise<CashRegistersUpdatedManyDocumentResponse> => {
  const query = queryString([
    { name: 'select', value: options?.select?.join(',') || undefined },
    { name: 'lang', value: options?.language || 'en' },
    { name: 'response_type', value: options?.response_type || undefined },
  ]);
  try {
    const res = await instance.put<CashRegistersUpdatedManyDocumentResponse>(
      `/remove-assign-inventory-from-all${query}`,
      {
        inventory_id,
      },
    );
    return res?.data;
  } catch (error: any) {
    return error?.response?.data;
  }
};

export const createCashRegistersService = async (
  cash_register_data: OperationCreateCashRegisters,
  options?: OptionsDocumentResponse,
  callback?: (data: CashRegistersDocumentResponse) => void,
) => {
  const query = queryString([
    { name: 'select', value: options?.select?.join(',') || undefined },
    { name: 'lang', value: options?.language || 'en' },
    { name: 'response_type', value: options?.response_type || undefined },
  ]);
  toast.promise(
    instance.post<CashRegistersDocumentResponse>(`/${query}`, {
      name: cash_register_data.name,
    }),
    {
      loading: 'Creating cash register...',
      success: (res) => {
        callback && callback(res.data);
        return res.data.message;
      },
      error: (err) => {
        callback && callback(err.response?.data);
        return err.response?.data?.message;
      },
    },
  );
};

export const updateCashRegistersService = async (
  cash_register_id: string,
  cash_register_data: OperationUpdateCashRegisters,
  options?: OptionsDocumentResponse,
  callback?: (data: CashRegistersDocumentResponse) => void,
) => {
  const query = queryString([
    { name: 'select', value: options?.select?.join(',') || undefined },
    { name: 'lang', value: options?.language || 'en' },
    { name: 'response_type', value: options?.response_type || undefined },
  ]);
  toast.promise(
    instance.put<CashRegistersDocumentResponse>(`/${cash_register_id}${query}`, {
      name: cash_register_data.name,
      pin: cash_register_data.pin,
    }),
    {
      loading: 'Updating cash register...',
      success: (res) => {
        callback && callback(res.data);
        return res.data.message;
      },
      error: (err) => {
        callback && callback(err.response?.data);
        return err.response?.data?.message;
      },
    },
  );
};

export const deleteCashRegistersService = async (
  cash_register_id: string,
  options?: OptionsDocumentResponse,
  callback?: (data: CashRegistersDocumentResponse) => void,
) => {
  const query = queryString([
    { name: 'lang', value: options?.language || 'en' },
    { name: 'response_type', value: options?.response_type || undefined },
  ]);
  toast.promise(instance.delete<CashRegistersDocumentResponse>(`/${cash_register_id}${query}`), {
    loading: 'Deleting cash register...',
    success: (res) => {
      callback && callback(res.data);
      return res.data.message;
    },
    error: (err) => {
      callback && callback(err.response?.data);
      return err.response?.data?.message;
    },
  });
};
